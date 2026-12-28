// fact: Vercel turns every file in api/ into an endpoint unless its name starts with an underscore
import assert from "node:assert/strict";
import { env } from "node:process";
import { afterEach, beforeEach, mock, test } from "node:test";

import handler, { filledByPerson, validate } from "./contact.js";

const RESEND = "https://api.resend.com/emails";
const message = { name: "Amina", email: "amina@example.com", phone: "", subject: "A role", message: "Hello", website: "", elapsedMs: 9000, turnstile: "token" };

let requests;
let turnstilePasses;
let resendAnswers;

beforeEach(() => {
  requests = [];
  turnstilePasses = true;
  resendAnswers = async () => ({ ok: true, status: 200 });
  env.RESEND_API_KEY = "test-key";
  env.TURNSTILE_SECRET_KEY = "test-secret";
  delete env.CONTACT_TO;
  delete env.CONTACT_FROM;
  mock.method(console, "error", () => {});
  mock.method(globalThis, "fetch", async (url, options) => {
    requests.push({ url, options });
    return url === RESEND ? resendAnswers() : { json: async () => ({ success: turnstilePasses }) };
  });
});

afterEach(() => mock.restoreAll());

async function post(body, method = "POST") {
  const answer = { headers: {} };
  const response = {
    setHeader: (name, value) => {
      answer.headers[name] = value;
    },
    status(code) {
      answer.status = code;
      return this;
    },
    json(data) {
      answer.data = data;
      return this;
    },
  };
  await handler({ method, headers: { "x-forwarded-for": "203.0.113.7, 10.0.0.1" }, body }, response);
  return answer;
}

const emails = () => requests.filter(({ url }) => url === RESEND).map(({ options }) => JSON.parse(options.body));

test("a valid message is emailed with the visitor as reply-to", async () => {
  const answer = await post(message);
  assert.equal(answer.status, 200);
  assert.equal(emails().length, 1);
  assert.equal(emails()[0].reply_to, "amina@example.com");
  assert.equal(emails()[0].to.length, 1);
});

test("a body sent as a JSON string works too", async () => {
  assert.equal((await post(JSON.stringify(message))).status, 200);
});

test("anything but POST is refused", async () => {
  const answer = await post(undefined, "GET");
  assert.equal(answer.status, 405);
  assert.equal(answer.headers.Allow, "POST");
});

test("a broken or missing body gets a readable 400", async () => {
  for (const body of ["{broken", undefined, null, "null"]) {
    const answer = await post(body);
    assert.equal(answer.status, 400);
    assert.equal(typeof answer.data.error, "string");
  }
  assert.equal(emails().length, 0);
});

test("a filled honeypot looks successful but sends nothing", async () => {
  assert.equal((await post({ ...message, website: "https://spam.example" })).status, 200);
  assert.equal(requests.length, 0);
});

test("the fill time must be a real number of at least three seconds", () => {
  assert.equal(filledByPerson(3000), true);
  for (const value of [2999, 0, -1, NaN, Infinity, "9000", null, undefined]) {
    assert.equal(filledByPerson(value), false);
  }
});

test("a message sent too fast is refused before any outside request", async () => {
  assert.equal((await post({ ...message, elapsedMs: 100 })).status, 400);
  assert.equal(requests.length, 0);
});

test("a missing or rejected bot check sends nothing and mentions the box", async () => {
  const missing = await post({ ...message, turnstile: "" });
  turnstilePasses = false;
  const rejected = await post(message);
  for (const answer of [missing, rejected]) {
    assert.equal(answer.status, 400);
    assert.match(answer.data.error, /box to tick/);
  }
  assert.equal(emails().length, 0);
});

test("the bot check receives the visitor's own address", async () => {
  await post(message);
  assert.equal(requests[0].options.body.get("remoteip"), "203.0.113.7");
});

test("required fields, the email format and the length limits are enforced", () => {
  for (const field of ["name", "email", "subject", "message"]) {
    assert.match(validate({ ...message, [field]: "  " }).error, new RegExp(field));
  }
  assert.ok(validate({ ...message, email: "not-an-email" }).error);
  assert.ok(validate({ ...message, name: { nested: true } }).error);
  assert.equal(validate({ ...message, name: "a".repeat(100) }).error, undefined);
  assert.ok(validate({ ...message, name: "a".repeat(101) }).error);
});

test("HTML in a message is escaped in the email", async () => {
  await post({ ...message, message: `<img src=x onerror="alert('hi')">` });
  assert.ok(!emails()[0].html.includes("<img"));
  assert.ok(emails()[0].html.includes("&lt;img"));
});

test("an email service that refuses or can't be reached gives a readable 502", async () => {
  const failures = [
    async () => ({ ok: false, status: 500 }),
    async () => {
      throw new Error("network down");
    },
  ];
  for (const failure of failures) {
    resendAnswers = failure;
    const answer = await post(message);
    assert.equal(answer.status, 502);
    assert.match(answer.data.error, /email me directly/);
  }
});

test("failure logs never contain the visitor's details", async () => {
  resendAnswers = async () => ({ ok: false, status: 500 });
  await post(message);
  const logged = console.error.mock.calls.flatMap(({ arguments: values }) => values).join(" ");
  assert.match(logged, /500/);
  assert.doesNotMatch(logged, /Amina|amina@example\.com|Hello/);
});

test("a missing email key says to email directly", async () => {
  delete env.RESEND_API_KEY;
  const answer = await post(message);
  assert.equal(answer.status, 500);
  assert.match(answer.data.error, /email me directly/);
});

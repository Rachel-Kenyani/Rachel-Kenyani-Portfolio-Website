import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { createTokenGate } from "./tokenGate.js";

test("a send made before the check finishes gets the token once it arrives", async () => {
  const gate = createTokenGate();
  const sending = gate.wait(1000);
  gate.settle("token-1");
  assert.equal(await sending, "token-1");
});

test("a finished check answers straight away", async () => {
  const gate = createTokenGate();
  gate.settle("token-1");
  assert.equal(await gate.wait(1000), "token-1");
});

test("a check that needs a tick or fails answers with an empty token", async () => {
  const gate = createTokenGate();
  gate.settle("");
  assert.equal(await gate.wait(1000), "");
});

test("a used token is not handed out again after a reset", async () => {
  const gate = createTokenGate();
  gate.settle("token-1");
  gate.reset();
  const sending = gate.wait(1000);
  gate.settle("token-2");
  assert.equal(await sending, "token-2");
});

test("closing the form cancels a waiting send", async () => {
  const gate = createTokenGate();
  const sending = gate.wait(1000);
  gate.cancel();
  assert.equal(await sending, null);
});

test("a check that never answers stops holding the message at the limit", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  const gate = createTokenGate();
  let answer;
  const sending = gate.wait(8000).then((value) => {
    answer = value;
  });
  mock.timers.tick(7999);
  await Promise.resolve();
  assert.equal(answer, undefined);
  mock.timers.tick(1);
  await sending;
  assert.equal(answer, "");
  mock.timers.reset();
});

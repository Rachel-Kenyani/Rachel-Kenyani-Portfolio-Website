import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("the CV download link asks the host for a file, not a preview", async () => {
  const { headers } = JSON.parse(await read("../../vercel.json"));
  const rule = headers.find((entry) => entry.headers.some((header) => header.key === "Content-Disposition"));

  assert.match("/Rachel Kenyani CV.pdf", new RegExp(`^${rule.source}$`));
  assert.deepEqual(rule.has, [{ type: "query", key: "download", value: "file" }]);
  const sent = Object.fromEntries(rule.headers.map(({ key, value }) => [key, value]));
  assert.match(sent["Content-Disposition"], /^attachment;/);
  // fact: iPhone Safari previews any file sent as application/pdf, even when it is marked as an attachment
  assert.equal(sent["Content-Type"], "application/octet-stream");
  assert.match(await read("../components/soft.jsx"), /CV_DOWNLOAD_PATH = `\$\{CV_PATH\}\?download=file`/);
});

test("the pop-up downloads from one link and previews from the other", async () => {
  const modal = await read("../components/CvModal.jsx");

  assert.match(modal, /href=\{CV_DOWNLOAD_PATH\}\s+download=/);
  assert.match(modal, /href=\{CV_PATH\}\s+target="_blank"/);
});

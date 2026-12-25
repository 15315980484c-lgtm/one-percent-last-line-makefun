import assert from "node:assert/strict";
import test from "node:test";
import { LINE } from "./main.ts";

test("line is between 1 and 159 characters", () => {
  assert.ok(LINE.length >= 1 && LINE.length <= 159, `length was ${LINE.length}`);
});

test("line is a single line", () => {
  assert.ok(!LINE.includes("\n"));
  assert.ok(!LINE.includes("\r"));
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { containsChunk } from "../src/frames.js";

test("фрейм должен содержать чанк целиком", () => {
  assert.equal(containsChunk("I'm not in a hurry", "I'm not in a hurry, so..."), true);
  assert.equal(containsChunk("I always get nervous", "When I speak, I always get nervous..."), true);
  assert.equal(containsChunk("I always get nervous", "When I get sick, I usually say..."), false);
  assert.equal(containsChunk("a highly analytical mind", "She has a ... ."), false);
  assert.equal(containsChunk("be devoted to your family / career", "She's devoted to ..."), true);
});

test("пропуск внутри фразы допустим, но не внутри чанка", () => {
  assert.equal(containsChunk("affects me this way", "I don't know why ... affects me this way..."), true);
  assert.equal(containsChunk("affects me this way", "I don't know why affects me ... this way..."), false);
});

/*
 * playback.test.js
 * Purpose: Tests for js/engine/playback.js (T10), driven against the real
 *          hand-written fixture from T02 rather than a mocked step list.
 * Owner: Nortey (implemented to unblock T18 — see T10)
 * Contract: exercises subscribe() notifications with step objects as
 *           defined in js/contract.md.
 */

import test from "node:test";
import assert from "node:assert/strict";
import { createPlaybackEngine } from "../js/engine/playback.js";
import { sixItemSteps } from "../js/fixtures/sixItemSteps.js";

test("throws on empty or missing steps array", () => {
  assert.throws(() => createPlaybackEngine([]));
  assert.throws(() => createPlaybackEngine(undefined));
});

test("starts at index 0 with the first step", () => {
  const engine = createPlaybackEngine(sixItemSteps);
  assert.strictEqual(engine.getCurrentIndex(), 0);
  assert.strictEqual(engine.getCurrentStep(), sixItemSteps[0]);
  assert.strictEqual(engine.getStepCount(), sixItemSteps.length);
});

test("stepForward advances and reports success/failure at the end", () => {
  const engine = createPlaybackEngine(sixItemSteps);
  const lastIndex = sixItemSteps.length - 1;

  for (let i = 0; i < lastIndex; i++) {
    assert.strictEqual(engine.stepForward(), true);
  }
  assert.strictEqual(engine.getCurrentIndex(), lastIndex);
  assert.strictEqual(engine.getCurrentStep(), sixItemSteps[lastIndex]);
  assert.strictEqual(engine.getCurrentStep().type, "done");

  assert.strictEqual(engine.stepForward(), false, "cannot advance past the last step");
  assert.strictEqual(engine.getCurrentIndex(), lastIndex);
});

test("stepBack retreats and reports failure at the start", () => {
  const engine = createPlaybackEngine(sixItemSteps);
  assert.strictEqual(engine.stepBack(), false, "cannot retreat before the first step");

  engine.stepForward();
  engine.stepForward();
  assert.strictEqual(engine.getCurrentIndex(), 2);

  assert.strictEqual(engine.stepBack(), true);
  assert.strictEqual(engine.getCurrentIndex(), 1);
});

test("reset returns to index 0 and stops playback", () => {
  const engine = createPlaybackEngine(sixItemSteps);
  engine.stepForward();
  engine.stepForward();
  engine.reset();
  assert.strictEqual(engine.getCurrentIndex(), 0);
  assert.strictEqual(engine.isPlaying(), false);
});

test("subscribe is notified with (step, index) on every change", () => {
  const engine = createPlaybackEngine(sixItemSteps);
  const seen = [];
  const unsubscribe = engine.subscribe((step, index) => seen.push({ step, index }));

  engine.stepForward();
  engine.stepForward();
  engine.stepBack();

  assert.strictEqual(seen.length, 3);
  assert.strictEqual(seen[0].index, 1);
  assert.strictEqual(seen[0].step, sixItemSteps[1]);
  assert.strictEqual(seen[1].index, 2);
  assert.strictEqual(seen[2].index, 1);

  unsubscribe();
  engine.stepForward();
  assert.strictEqual(seen.length, 3, "no further notifications after unsubscribe");
});

test("play advances automatically on the configured speed and stops at the end", (t) => {
  t.mock.timers.enable({ apis: ["setInterval"] });

  const engine = createPlaybackEngine(sixItemSteps, { speed: 100 });
  engine.play();
  assert.strictEqual(engine.isPlaying(), true);

  t.mock.timers.tick(100 * (sixItemSteps.length - 1));

  assert.strictEqual(engine.getCurrentIndex(), sixItemSteps.length - 1);
  assert.strictEqual(engine.isPlaying(), false, "playback stops itself at the last step");
});

test("pause stops advancing until play is called again", (t) => {
  t.mock.timers.enable({ apis: ["setInterval"] });

  const engine = createPlaybackEngine(sixItemSteps, { speed: 100 });
  engine.play();
  t.mock.timers.tick(200);
  const indexAfterTwoTicks = engine.getCurrentIndex();
  assert.strictEqual(indexAfterTwoTicks, 2);

  engine.pause();
  t.mock.timers.tick(500);
  assert.strictEqual(engine.getCurrentIndex(), indexAfterTwoTicks, "no movement while paused");

  engine.play();
  t.mock.timers.tick(100);
  assert.strictEqual(engine.getCurrentIndex(), indexAfterTwoTicks + 1);
});

test("setSpeed rejects non-positive values", () => {
  const engine = createPlaybackEngine(sixItemSteps);
  assert.throws(() => engine.setSpeed(0));
  assert.throws(() => engine.setSpeed(-10));
});

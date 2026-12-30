/*
 * playback.js
 * Purpose: Playback engine for a collected steps array — play, pause,
 *          step forward/back, reset, and speed control.
 * Owner: Dwomoh (implemented by Nortey to unblock T18 — see T10)
 * Contract: operates on an array of step objects as defined in
 *           js/contract.md (type, indices, array, line, text). Listeners
 *           registered via subscribe() receive the current step object and
 *           its index every time the current position changes.
 */

export function createPlaybackEngine(steps, { speed = 800 } = {}) {
  if (!Array.isArray(steps) || steps.length === 0) {
    throw new Error("createPlaybackEngine requires a non-empty steps array");
  }
  if (typeof speed !== "number" || speed <= 0) {
    throw new Error("createPlaybackEngine speed must be a positive number of milliseconds");
  }

  let currentIndex = 0;
  let intervalId = null;
  let currentSpeed = speed;
  const listeners = new Set();

  function notify() {
    for (const listener of listeners) {
      listener(steps[currentIndex], currentIndex);
    }
  }

  function stepForward() {
    if (currentIndex >= steps.length - 1) {
      pause();
      return false;
    }
    currentIndex += 1;
    notify();
    return true;
  }

  function stepBack() {
    if (currentIndex <= 0) {
      return false;
    }
    currentIndex -= 1;
    notify();
    return true;
  }

  function play() {
    if (intervalId !== null || currentIndex >= steps.length - 1) {
      return;
    }
    intervalId = setInterval(() => {
      const advanced = stepForward();
      if (!advanced || currentIndex >= steps.length - 1) {
        pause();
      }
    }, currentSpeed);
  }

  function pause() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  function reset() {
    pause();
    currentIndex = 0;
    notify();
  }

  function setSpeed(milliseconds) {
    if (typeof milliseconds !== "number" || milliseconds <= 0) {
      throw new Error("setSpeed requires a positive number of milliseconds");
    }
    currentSpeed = milliseconds;
    if (intervalId !== null) {
      pause();
      play();
    }
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  function isPlaying() {
    return intervalId !== null;
  }

  function getCurrentIndex() {
    return currentIndex;
  }

  function getCurrentStep() {
    return steps[currentIndex];
  }

  function getStepCount() {
    return steps.length;
  }

  return {
    play,
    pause,
    stepForward,
    stepBack,
    reset,
    setSpeed,
    subscribe,
    isPlaying,
    getCurrentIndex,
    getCurrentStep,
    getStepCount,
  };
}

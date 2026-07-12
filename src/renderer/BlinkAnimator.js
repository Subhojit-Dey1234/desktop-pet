/**
 * Repeatedly toggles a "blink" class on an element at randomized intervals.
 * Timing and class name are configurable, not hard-coded.
 */
export class BlinkAnimator {
  constructor(element, { minDelayMs = 3000, maxDelayMs = 7000, durationMs = 250, activeClass = 'is-blinking' } = {}) {
    this._element = element;
    this._minDelayMs = minDelayMs;
    this._maxDelayMs = maxDelayMs;
    this._durationMs = durationMs;
    this._activeClass = activeClass;
  }

  start() {
    this._scheduleNext();
  }

  _scheduleNext() {
    const delay = Math.random() * (this._maxDelayMs - this._minDelayMs) + this._minDelayMs;
    setTimeout(() => {
      this._element.classList.add(this._activeClass);
      setTimeout(() => this._element.classList.remove(this._activeClass), this._durationMs);
      this._scheduleNext();
    }, delay);
  }
}

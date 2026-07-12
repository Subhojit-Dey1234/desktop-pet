const { screen } = require('electron');

/**
 * Drives the autonomous back-and-forth walk on a PositionableWindow.
 * Pauses while a DragController reports an active drag, and picks a new
 * walk target whenever a drag ends. Only depends on the small interfaces
 * it needs (isDragging/onDragEnd, getPosition/setPosition).
 */
class WalkController {
  constructor(positionableWindow, dragController, { width, step, intervalMs, distance }) {
    this._window = positionableWindow;
    this._dragController = dragController;
    this._petWidth = width;
    this._step = step;
    this._intervalMs = intervalMs;
    this._distance = distance;

    this._nearX = null;
    this._farX = null;
    this._targetX = null;
    this._timer = null;

    dragController.onDragEnd(() => this._resetTarget());
  }

  start() {
    this._timer = setInterval(() => this._tick(), this._intervalMs);
  }

  stop() {
    if (this._timer) clearInterval(this._timer);
  }

  _resetTarget() {
    this._nearX = null;
    this._farX = null;
    this._targetX = null;
  }

  _tick() {
    if (this._dragController.isDragging()) return;

    const { x: winX, y: winY } = this._window.getPosition();
    const { width: screenWidth } = screen.getPrimaryDisplay().workAreaSize;

    if (this._targetX === null) {
      const onLeftHalf = winX + this._petWidth / 2 < screenWidth / 2;
      this._nearX = winX;
      this._farX = onLeftHalf ? winX + this._distance : winX - this._distance;
      this._targetX = this._farX;
    }

    const direction = this._targetX > winX ? 1 : -1;
    let nextX = winX + this._step * direction;
    const reachedTarget = direction === 1 ? nextX >= this._targetX : nextX <= this._targetX;
    if (reachedTarget) {
      nextX = this._targetX;
      this._targetX = this._targetX === this._farX ? this._nearX : this._farX;
    }

    this._window.setPosition(nextX, winY);
  }
}

module.exports = WalkController;

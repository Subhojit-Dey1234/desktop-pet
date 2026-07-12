/**
 * Turns raw mouse events on the pet element into bridge calls (drag
 * start/move/end, hover-based click-through toggling) and a tap callback
 * for taps that never crossed the drag threshold. Depends only on the
 * bridge's small public shape (setIgnoreMouseEvents/dragStart/dragMove/
 * dragEnd), not on any concrete IPC implementation.
 */
export class DragInputHandler {
  constructor(targetElement, bridge, { threshold = 4, onTap } = {}) {
    this._target = targetElement;
    this._bridge = bridge;
    this._threshold = threshold;
    this._onTap = onTap;

    this._dragging = false;
    this._moved = false;
    this._originX = 0;
    this._originY = 0;

    this._handleMouseDown = this._handleMouseDown.bind(this);
    this._handleMouseMove = this._handleMouseMove.bind(this);
    this._handleMouseUp = this._handleMouseUp.bind(this);
  }

  attach() {
    this._target.addEventListener('mousedown', this._handleMouseDown);
    window.addEventListener('mousemove', this._handleMouseMove);
    window.addEventListener('mouseup', this._handleMouseUp);
    this._target.addEventListener('mouseenter', () => this._bridge.setIgnoreMouseEvents(false));
    this._target.addEventListener('mouseleave', () => this._bridge.setIgnoreMouseEvents(true));
  }

  _handleMouseDown(event) {
    this._dragging = true;
    this._moved = false;
    this._originX = event.screenX;
    this._originY = event.screenY;
    this._bridge.setIgnoreMouseEvents(false);
    this._bridge.dragStart(event.screenX, event.screenY);
  }

  _handleMouseMove(event) {
    if (!this._dragging) return;
    if (!this._moved) {
      const dx = event.screenX - this._originX;
      const dy = event.screenY - this._originY;
      if (Math.hypot(dx, dy) > this._threshold) this._moved = true;
    }
    if (this._moved) {
      this._bridge.dragMove(event.screenX, event.screenY);
    }
  }

  _handleMouseUp(event) {
    if (!this._dragging) return;
    this._dragging = false;
    this._bridge.dragEnd();
    if (!this._moved && this._onTap) this._onTap();

    const overTarget = event.target === this._target || this._target.contains(event.target);
    this._bridge.setIgnoreMouseEvents(!overTarget);
  }
}

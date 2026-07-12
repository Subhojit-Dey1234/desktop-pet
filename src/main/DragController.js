const { ipcMain } = require('electron');

/**
 * Translates renderer drag IPC events into movement on a PositionableWindow
 * ({ getPosition, setPosition }). Depends only on that small shape, not the
 * concrete PetWindow/BrowserWindow, so any object with the same shape works.
 */
class DragController {
  constructor(positionableWindow) {
    this._window = positionableWindow;
    this._dragStart = null;
    this._onDragEnd = null;

    ipcMain.on('drag-start', this._handleDragStart);
    ipcMain.on('drag-move', this._handleDragMove);
    ipcMain.on('drag-end', this._handleDragEnd);
  }

  isDragging() {
    return this._dragStart !== null;
  }

  onDragEnd(handler) {
    this._onDragEnd = handler;
  }

  _handleDragStart = (event, { mouseX, mouseY }) => {
    const { x, y } = this._window.getPosition();
    this._dragStart = { mouseX, mouseY, winX: x, winY: y };
  };

  _handleDragMove = (event, { mouseX, mouseY }) => {
    if (!this._dragStart) return;
    const dx = mouseX - this._dragStart.mouseX;
    const dy = mouseY - this._dragStart.mouseY;
    this._window.setPosition(this._dragStart.winX + dx, this._dragStart.winY + dy);
  };

  _handleDragEnd = () => {
    this._dragStart = null;
    if (this._onDragEnd) this._onDragEnd();
  };
}

module.exports = DragController;

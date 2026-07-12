const { BrowserWindow } = require('electron');

/**
 * Owns the transparent, always-on-top pet window and exposes the minimal
 * position/visibility surface other controllers need (a PositionableWindow).
 */
class PetWindow {
  constructor({ width, height, x, y, preloadPath }) {
    this._window = new BrowserWindow({
      width,
      height,
      x,
      y,
      frame: false,
      transparent: true,
      backgroundColor: '#00000000',
      hasShadow: false,
      alwaysOnTop: true,
      resizable: false,
      movable: false,
      minimizable: false,
      fullscreenable: false,
      skipTaskbar: true,
      focusable: false,
      show: false,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        backgroundThrottling: false,
        preload: preloadPath,
      },
    });

    this._window.setVisibleOnAllWorkspaces(true);
    this._window.setIgnoreMouseEvents(true, { forward: true });
  }

  load(filePath) {
    this._window.loadFile(filePath);
    this._window.once('ready-to-show', () => this._window.show());
  }

  getPosition() {
    const [x, y] = this._window.getPosition();
    return { x, y };
  }

  setPosition(x, y) {
    this._window.setPosition(Math.round(x), Math.round(y));
  }

  setIgnoreMouseEvents(ignore) {
    this._window.setIgnoreMouseEvents(ignore, { forward: true });
  }

  onClosed(handler) {
    this._window.on('closed', handler);
  }
}

module.exports = PetWindow;

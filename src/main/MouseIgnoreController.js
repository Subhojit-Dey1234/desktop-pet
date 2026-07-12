const { ipcMain } = require('electron');

/**
 * Lets the renderer toggle click-through on the window (needed since the
 * window is otherwise transparent and mouse-event-ignoring by default).
 */
class MouseIgnoreController {
  constructor(positionableWindow) {
    ipcMain.on('set-ignore-mouse-events', (event, ignore) => {
      positionableWindow.setIgnoreMouseEvents(ignore);
    });
  }
}

module.exports = MouseIgnoreController;

const { contextBridge, ipcRenderer } = require('electron');

/**
 * Sole responsibility: translate renderer calls into the specific IPC
 * messages the main process understands. This is the only surface the
 * renderer gets (interface segregation) — no raw ipcRenderer access leaks
 * through the context bridge.
 */
class PetBridge {
  setIgnoreMouseEvents(ignore) {
    ipcRenderer.send('set-ignore-mouse-events', ignore);
  }

  dragStart(mouseX, mouseY) {
    ipcRenderer.send('drag-start', { mouseX, mouseY });
  }

  dragMove(mouseX, mouseY) {
    ipcRenderer.send('drag-move', { mouseX, mouseY });
  }

  dragEnd() {
    ipcRenderer.send('drag-end');
  }
}

const bridge = new PetBridge();

contextBridge.exposeInMainWorld('petBridge', {
  setIgnoreMouseEvents: bridge.setIgnoreMouseEvents.bind(bridge),
  dragStart: bridge.dragStart.bind(bridge),
  dragMove: bridge.dragMove.bind(bridge),
  dragEnd: bridge.dragEnd.bind(bridge),
});

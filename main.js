const { app, screen } = require('electron');
const path = require('path');

const PetWindow = require('./src/main/PetWindow');
const DragController = require('./src/main/DragController');
const WalkController = require('./src/main/WalkController');
const MouseIgnoreController = require('./src/main/MouseIgnoreController');
const { PET_WIDTH, PET_HEIGHT, WALK } = require('./src/main/constants');

function createPet() {
  const { width: screenWidth } = screen.getPrimaryDisplay().workAreaSize;

  const petWindow = new PetWindow({
    width: PET_WIDTH,
    height: PET_HEIGHT,
    x: screenWidth - PET_WIDTH,
    y: 0,
    preloadPath: path.join(__dirname, 'preload.js'),
  });
  petWindow.load(path.join(__dirname, 'index.html'));

  new MouseIgnoreController(petWindow);

  const dragController = new DragController(petWindow);
  const walkController = new WalkController(petWindow, dragController, {
    width: PET_WIDTH,
    step: WALK.STEP,
    intervalMs: WALK.INTERVAL_MS,
    distance: WALK.DISTANCE,
  });
  walkController.start();

  petWindow.onClosed(() => walkController.stop());

  return petWindow;
}

app.whenReady().then(() => {
  if (process.platform === 'darwin' && app.dock) {
    app.dock.hide();
    app.setActivationPolicy('accessory');
  }
  createPet();
});

app.on('window-all-closed', () => {
  app.quit();
});

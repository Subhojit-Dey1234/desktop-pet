import { PetApp } from './src/renderer/PetApp.js';

const app = new PetApp({
  wrapperEl: document.getElementById('wrapper'),
  petEl: document.getElementById('pet'),
  speechBubbleEl: document.getElementById('speechBubble'),
  bridge: window.petBridge,
});

app.start();

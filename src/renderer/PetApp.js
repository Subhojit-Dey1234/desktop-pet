import { SpriteLoader } from './SpriteLoader.js';
import { BlinkAnimator } from './BlinkAnimator.js';
import { SpeechBubble } from './SpeechBubble.js';
import { DragInputHandler } from './DragInputHandler.js';

const PIXEL_SPRITES = [
  'svg/orange_tabby_pixel_cat.svg',
  'svg/gray_tabby_pixel_cat.svg',
  'svg/white_pixel_cat.svg',
  'svg/black_pixel_cat.svg',
];

const POKE_LINES = ['meeoww', 'meow', 'meeeeowwww'];

/**
 * Composition root for the renderer: wires the sprite loader, blink
 * animator, speech bubble and drag input handler together. Each of those
 * is injected/instantiated here rather than reaching into globals, so this
 * is the only class that needs to know how the pieces fit together.
 */
export class PetApp {
  constructor({ wrapperEl, petEl, speechBubbleEl, bridge }) {
    this._wrapper = wrapperEl;
    this._pet = petEl;

    this._spriteLoader = new SpriteLoader(PIXEL_SPRITES);
    this._blinkAnimator = new BlinkAnimator(this._wrapper);
    this._speechBubble = new SpeechBubble(speechBubbleEl, POKE_LINES);
    this._dragInput = new DragInputHandler(petEl, bridge, {
      onTap: () => this._handlePoke(),
    });
  }

  async start() {
    await this._spriteLoader.applyRandomTo(this._pet);
    this._blinkAnimator.start();
    this._dragInput.attach();
  }

  _handlePoke() {
    this._wrapper.classList.add('is-poked');
    setTimeout(() => this._wrapper.classList.remove('is-poked'), 400);
    this._speechBubble.showRandomLine();
  }
}

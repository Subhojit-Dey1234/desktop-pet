/**
 * Fetches and applies a random SVG sprite onto a target <svg> element.
 * New sprite sets can be swapped in via the constructor without touching
 * this class (open/closed).
 */
export class SpriteLoader {
  constructor(sprites) {
    this._sprites = sprites;
  }

  pickRandom() {
    return this._sprites[Math.floor(Math.random() * this._sprites.length)];
  }

  async applyRandomTo(svgElement) {
    const src = this.pickRandom();
    const response = await fetch(src);
    const markup = await response.text();
    const parsed = new DOMParser().parseFromString(markup, 'image/svg+xml').documentElement;

    svgElement.replaceChildren(...parsed.childNodes);
    svgElement.setAttribute('viewBox', parsed.getAttribute('viewBox'));
  }
}

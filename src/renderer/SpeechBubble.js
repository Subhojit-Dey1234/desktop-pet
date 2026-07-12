/**
 * Owns showing a random line in the speech bubble element and hiding it
 * again after a delay. Knows nothing about what triggers it (poke, etc).
 */
export class SpeechBubble {
  constructor(element, lines, { visibleMs = 1200 } = {}) {
    this._element = element;
    this._lines = lines;
    this._visibleMs = visibleMs;
    this._hideTimeout = null;
  }

  showRandomLine() {
    const line = this._lines[Math.floor(Math.random() * this._lines.length)];
    this._element.textContent = line;
    this._element.classList.remove('hidden');
    this._element.classList.add('visible');

    if (this._hideTimeout) clearTimeout(this._hideTimeout);
    this._hideTimeout = setTimeout(() => {
      this._element.classList.remove('visible');
    }, this._visibleMs);
  }
}

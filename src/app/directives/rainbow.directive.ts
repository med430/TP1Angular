import {Directive, signal} from '@angular/core';

@Directive({
  selector: 'input[appRainbow], textarea[appRainbow]',
  host: {
    '[style.color]': 'color()',
    '[style.border-color]': 'color()',
    '(keyup)': 'onKeyUp()',
  }
})
export class RainbowDirective {
  color = signal('black');

  onKeyUp() {
    const newColor = this.randomColor();
    this.color.set(newColor);
  }

  private randomColor(): string {
    return "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
  }
}

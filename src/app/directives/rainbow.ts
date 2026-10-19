import {Directive, HostBinding, HostListener} from '@angular/core';

@Directive({
  selector: 'input[appRainbow], textarea[appRainbow]',
})
export class Rainbow {
  @HostBinding('style.color')
  color = 'black';

  @HostBinding('style.border-color')
  borderColor = 'black';

  @HostListener('keyup')
  onKeyUp() {
    const newColor = this.randomColor();
    this.color = newColor;
    this.borderColor = newColor;
  }

  private randomColor(): string {
    return "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
  }
}

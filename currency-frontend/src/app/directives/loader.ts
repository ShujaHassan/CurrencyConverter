import { Directive, ElementRef, Input } from '@angular/core';

@Directive({
  selector: '[appLoader]'
})
export class LoaderDirective {
  constructor(private el: ElementRef) {}

  @Input() set appLoader(isLoading: boolean) {
    this.el.nativeElement.style.opacity = isLoading ? 0.5 : 1;
  }
}

import {
  Directive,
  ElementRef,
  Renderer2,
  inject
} from '@angular/core';

@Directive({
  selector: '[appEstado]',
  standalone: true
})
export class EstadoDirective {

  private readonly elementRef = inject(ElementRef);
  private readonly renderer = inject(Renderer2);

  constructor() {

    this.renderer.setStyle(
      this.elementRef.nativeElement,
      'font-weight',
      '600'
    );

    this.renderer.setStyle(
      this.elementRef.nativeElement,
      'padding',
      '4px 10px'
    );

    this.renderer.setStyle(
      this.elementRef.nativeElement,
      'border-radius',
      '20px'
    );

    this.renderer.setStyle(
      this.elementRef.nativeElement,
      'display',
      'inline-block'
    );
  }
}
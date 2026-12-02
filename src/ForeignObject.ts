export class ForeignObject {
  constructor(readonly domNode: SVGForeignObjectElement) {}

  /**
   * Shifts the foreign object by the specified vector.
   *
   * Modifies the `x` and `y` attributes (rather than the `transform` attribute, for instance).
   */
  shift(dx: number, dy: number): void {
    this.domNode.setAttribute('x', `${this.domNode.x.baseVal.value + dx}`);
    this.domNode.setAttribute('y', `${this.domNode.y.baseVal.value + dy}`);
  }
}

import { LengthList } from './LengthList';

export class Text {
  constructor(readonly domNode: SVGTextElement) {}

  /**
   * Shifts the text element by the specified vector.
   *
   * Modifies the `x` and `y` attributes (rather than the `transform` attribute, for instance).
   *
   * The `x` and `y` attributes of descendent `tspan` elements are also modified (if present).
   */
  shift(dx: number, dy: number): void {
    let x = LengthList.matching(this.domNode.x.baseVal);
    let y = LengthList.matching(this.domNode.y.baseVal);

    // in case `x` and `y` attributes were unspecified beforehand
    this.domNode.setAttribute('x', x.isEmpty() ? `${dx}` : x.shifted(dx).toString());
    this.domNode.setAttribute('y', y.isEmpty() ? `${dy}` : y.shifted(dy).toString());

    this.domNode.querySelectorAll('tspan').forEach(tspan => {
      let x = LengthList.matching(tspan.x.baseVal);
      let y = LengthList.matching(tspan.y.baseVal);

      if (!x.isEmpty()) { tspan.setAttribute('x', x.shifted(dx).toString()); }
      if (!y.isEmpty()) { tspan.setAttribute('y', y.shifted(dy).toString()); }
    });
  }
}

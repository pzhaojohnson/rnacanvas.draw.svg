export class LengthList {
  /**
   * Returns a length list matching the specified `SVGLengthList` instance.
   */
  static matching(target: SVGLengthList): LengthList {
    let lengths: number[] = [];

    for (let i = 0; i < target.numberOfItems; i++) {
      lengths.push(target.getItem(i).value);
    }

    return new LengthList(lengths);
  }

  readonly #lengths: number[];

  constructor(lengths: number[]) {
    this.#lengths = [...lengths];
  }

  isEmpty(): boolean {
    return this.#lengths.length == 0;
  }

  /**
   * Returns a new length list with the specified offset added to every length.
   *
   * Does not modify this length list.
   */
  shifted(offset: number): LengthList {
    return new LengthList(this.#lengths.map(length => length + offset));
  }

  /**
   * Returns the string that would be the value of an SVG attribute representing this length list.
   */
  toString(): string {
    return this.#lengths.join(' ');
  }
}

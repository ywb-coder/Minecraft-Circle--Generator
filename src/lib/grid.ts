/**
 * Blueprint grid coordinate mapping. A grid of `size` cells spans the
 * shape's axis range: -floor(size/2) .. ceil(size/2)-1 (even sizes have
 * no center cell, so the range is asymmetric). Display row 0 is the top
 * row, i.e. the largest y. Getting this off by one for even sizes shifts
 * every row-count label by one row.
 */
export function gridTopY(sizeH: number): number {
  return sizeH - 1 - Math.floor(sizeH / 2);
}

export function gridRowY(sizeH: number, row: number): number {
  return gridTopY(sizeH) - row;
}

export function gridLeftX(sizeW: number): number {
  return -Math.floor(sizeW / 2);
}

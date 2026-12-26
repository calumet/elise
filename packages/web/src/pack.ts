export type Size = { w: number; h: number };
export type Box = { col: number; row: number; w: number; h: number };

export const pack = (sizes: Size[], columns: number): Box[] => {
  const boxes: Box[] = [];
  const at = (row: number, col: number): Box | undefined =>
    boxes.find(
      (box) => row >= box.row && row < box.row + box.h && col >= box.col && col < box.col + box.w,
    );
  const free = (row: number, col: number, w: number, h: number): boolean => {
    for (let r = row; r < row + h; r++) {
      for (let c = col; c < col + w; c++) if (at(r, c)) return false;
    }
    return true;
  };

  for (const size of sizes) {
    const w = Math.min(size.w, columns);
    place: for (let row = 0; ; row++) {
      for (let col = 0; col + w <= columns; col++) {
        if (!free(row, col, w, size.h)) continue;
        boxes.push({ col, row, w, h: size.h });
        break place;
      }
    }
  }

  const rows = Math.max(0, ...boxes.map((box) => box.row + box.h));
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      if (at(row, col)) continue;
      const left = at(row, col - 1);
      if (left && free(left.row, col, 1, left.h)) {
        const band = [left];
        for (;;) {
          const next = at(left.row, band[band.length - 1].col - 1);
          if (!next || next.row !== left.row || next.h !== left.h) break;
          band.push(next);
        }
        const grown = band.reduce((narrowest, box) => (box.w < narrowest.w ? box : narrowest));
        for (const box of band) if (box.col > grown.col) box.col += 1;
        grown.w += 1;
        continue;
      }
      const above = at(row - 1, col);
      if (above && free(row, above.col, above.w, 1)) {
        above.h += 1;
        continue;
      }
      const right = at(row, col + 1);
      if (right && free(right.row, col, 1, right.h)) {
        right.col -= 1;
        right.w += 1;
      }
    }
  }
  return boxes;
};

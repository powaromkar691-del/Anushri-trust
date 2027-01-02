/** A picture's share of its row, and how many gaps the row has. */
export type Place = { part: number; gaps: number };

/**
 * Breaks pictures into rows that fill the width without cropping anything: in a row every picture has the
 * same height, so each takes a share equal to its own shape (width / height) over the sum of the row.
 * `rhythm` is the sum wanted for the first row, the second and so on, repeating: a small sum makes a tall row,
 * a large one a low row. The whole wall is weighed at once, so no picture is left alone at the end by accident.
 * A last row with a sum under `least` is not stretched to the full width, or one picture would fill the screen.
 */
export function wallRows(shapes: number[], rhythm: number[], least: number): Place[] {
  const beats = rhythm.length;
  /* best[i][b]: cheapest way to lay the pictures from i on, when the next row is beat b. */
  const best: { cost: number; end: number }[][] = [];
  best[shapes.length] = rhythm.map(() => ({ cost: 0, end: 0 }));
  for (let i = shapes.length - 1; i >= 0; i--) {
    best[i] = rhythm.map((wanted, beat) => {
      let sum = 0;
      let pick = { cost: Infinity, end: i + 1 };
      for (let end = i + 1; end <= Math.min(shapes.length, i + 5); end++) {
        sum += shapes[end - 1];
        if (sum < least && end < shapes.length) continue;
        /* Where there is width for company, a picture on its own in a row looks forgotten. */
        const lonely = end === i + 1 && least > 1 ? 0.4 : 0;
        const cost = Math.log(sum / wanted) ** 2 + lonely + best[end][(beat + 1) % beats].cost;
        if (cost < pick.cost) pick = { cost, end };
      }
      return pick;
    });
  }
  const places: Place[] = [];
  for (let i = 0, beat = 0; i < shapes.length; beat = (beat + 1) % beats) {
    const { end } = best[i][beat];
    const row = shapes.slice(i, end);
    const total = row.reduce((so, shape) => so + shape, 0);
    /* Nearly full is stretched to full: a small gap at the end would look like a mistake. */
    const sum = total > least * 0.85 ? total : least;
    places.push(...row.map((shape) => ({ part: shape / sum, gaps: row.length - 1 })));
    i = end;
  }
  return places;
}

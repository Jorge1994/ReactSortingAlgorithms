export function findSwappedPositions(before: number[], after: number[]) {
  if (before.length !== after.length) return undefined;

  const changed: number[] = [];
  for (let index = 0; index < after.length; index++) {
    if (before[index] === after[index]) continue;
    changed.push(index);
    if (changed.length > 2) return undefined;
  }

  const [left, right] = changed;
  if (
    changed.length === 2 &&
    before[left] !== -1 && before[right] !== -1 &&
    before[left] === after[right] && before[right] === after[left]
  ) {
    return [left, right] as const;
  }
}

export function commaizeNumber(number: number) {
  return number.toLocaleString('en-US');
}

export function roundNumber(number: number, multiple: number) {
  return Math.round(number / multiple) * multiple;
}

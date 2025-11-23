export function formatKoreanWon(value: string): string {
  const num = value.replace(/[^0-9]/g, '');
  if (num === '') return '';
  return Number(num).toLocaleString('ko-KR');
}

export function parseKoreanWon(value: string): number {
  return Number(value.replace(/[^0-9]/g, '')) || 0;
}

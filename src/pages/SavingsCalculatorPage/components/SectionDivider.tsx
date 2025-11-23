import { Border, Spacing } from 'tosslib';

interface SectionDividerProps {
  /** Border 높이 (기본값: 16) */
  borderHeight?: number;
  /** Border 전후 Spacing 크기 (기본값: 8) */
  spacingSize?: number;
}

/**
 * 섹션 구분선 컴포넌트
 * Spacing + Border + Spacing 조합을 하나의 컴포넌트로 제공
 *
 * @example
 * ```tsx
 * <SectionDivider />
 * <SectionDivider borderHeight={12} spacingSize={16} />
 * ```
 */
export function SectionDivider({ borderHeight = 16, spacingSize = 8 }: SectionDividerProps) {
  return (
    <>
      <Spacing size={spacingSize} />
      <Border height={borderHeight} />
      <Spacing size={spacingSize} />
    </>
  );
}

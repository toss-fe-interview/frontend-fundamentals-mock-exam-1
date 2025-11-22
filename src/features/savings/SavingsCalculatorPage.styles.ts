import { css } from '@emotion/react';
import { colors } from 'tosslib';
import { SAVINGS_CONSTANTS } from './utils/constants';

/**
 * 적금 계산기 페이지 스타일
 * 레이아웃과 포지셔닝 관련 스타일을 관리합니다.
 */

export const pageContainerStyle = css({
  minHeight: '100vh',
});

export const stickyFormStyle = css({
  position: 'sticky',
  top: 0,
  backgroundColor: colors.background,
  paddingBottom: SAVINGS_CONSTANTS.SPACING.SMALL,
});

/**
 * 스크린 리더 전용 스타일
 * 시각적으로는 보이지 않지만 스크린 리더에서 읽을 수 있도록 합니다.
 */
export const srOnlyStyle = css({
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  borderWidth: 0,
});

/**
 * 접근성을 위한 목록 스타일
 * 기본 리스트 스타일을 제거하여 시각적으로 깔끔하게 표시합니다.
 */
export const accessibleListStyle: React.CSSProperties = {
  listStyle: 'none',
  padding: 0,
  margin: 0,
};

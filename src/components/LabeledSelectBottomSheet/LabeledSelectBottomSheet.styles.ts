import { css } from '@emotion/react';

export const labelStyle = css({
  display: 'block',
  fontSize: 14,
  marginBottom: 6,
  paddingLeft: 20,
  cursor: 'pointer',
  userSelect: 'none',
  '&:hover': {
    opacity: 0.8,
  },
  '&:focus': {
    outline: '2px solid #0066ff',
    outlineOffset: 2,
  },
});

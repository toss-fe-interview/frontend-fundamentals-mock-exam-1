import { SelectBottomSheet } from 'tosslib';
import { useId, useRef, forwardRef } from 'react';
import type { ComponentProps, ReactElement } from 'react';
import { labelStyle } from './LabeledSelectBottomSheet.styles';

type SelectBottomSheetProps<T> = ComponentProps<typeof SelectBottomSheet<T>>;

interface LabeledSelectBottomSheetProps<T> extends Omit<SelectBottomSheetProps<T>, 'label'> {
  label?: string;
}

function LabeledSelectBottomSheetInner<T>(
  props: LabeledSelectBottomSheetProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>
) {
  const { label, ...restProps } = props;

  const wrapperRef = useRef<HTMLDivElement>(null);

  const labelId = useId();

  const handleLabelClick = () => {
    // NOTE: label 클릭 시 SelectBottomSheet의 버튼을 찾아서 클릭
    if (wrapperRef.current) {
      const button = wrapperRef.current.querySelector('button');
      if (button) {
        button.click();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleLabelClick();
    }
  };

  return (
    <div ref={ref}>
      {label && (
        <div
          tabIndex={0}
          id={labelId}
          css={labelStyle}
          onClick={handleLabelClick}
          onKeyDown={handleKeyDown}
          role="button"
        >
          {label}
        </div>
      )}

      <div ref={wrapperRef}>
        <SelectBottomSheet {...(restProps as any)} aria-labelledby={label ? labelId : undefined} />
      </div>
    </div>
  );
}

const LabeledSelectBottomSheet = forwardRef(LabeledSelectBottomSheetInner) as <T>(
  props: LabeledSelectBottomSheetProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> }
) => ReactElement;

(LabeledSelectBottomSheet as any).displayName = 'LabeledSelectBottomSheet';

export default LabeledSelectBottomSheet;

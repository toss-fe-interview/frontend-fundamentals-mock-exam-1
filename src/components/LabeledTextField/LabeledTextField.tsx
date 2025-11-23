import { TextField } from 'tosslib';
import { useId, forwardRef } from 'react';
import type { ComponentProps } from 'react';
import { labelStyle } from './LabeledTextField.styles';

type TextFieldProps = ComponentProps<typeof TextField>;

interface LabeledTextFieldProps extends Omit<TextFieldProps, 'label'> {
  label?: string;
}

const LabeledTextField = forwardRef<HTMLInputElement, LabeledTextFieldProps>((props, ref) => {
  const { label, ...restProps } = props;

  const inputId = useId();

  return (
    <div>
      {label && (
        <label htmlFor={inputId} css={labelStyle}>
          {label}
        </label>
      )}

      <TextField ref={ref} {...(restProps as any)} id={inputId} />
    </div>
  );
});

LabeledTextField.displayName = 'LabeledTextField';

export default LabeledTextField;

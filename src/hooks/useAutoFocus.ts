import { useEffect, useRef } from 'react';

/**
 * 컴포넌트 마운트 시 또는 조건이 충족되면 자동으로 포커스를 설정하는 훅
 *
 * @param enabled - 포커스를 활성화할 조건 (기본값: true)
 * @returns input 요소에 연결할 ref 객체
 *
 * @example
 * ```tsx
 * // 즉시 포커스
 * const inputRef = useAutoFocus<HTMLInputElement>();
 *
 * // 조건부 포커스 (로딩 완료 후)
 * const inputRef = useAutoFocus<HTMLInputElement>(!isLoading);
 * ```
 */
export function useAutoFocus<T extends HTMLElement>(enabled = true) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (enabled) {
      ref.current?.focus();
    }
  }, [enabled]);

  return ref;
}

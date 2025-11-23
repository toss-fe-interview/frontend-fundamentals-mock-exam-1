# Frontend Fundamentals 모의고사

## Getting started

```sh
yarn install
yarn dev
```

## 개선을 고려했던 부분들

1. `TextField(tosslib)` 컴포넌트 개선

   > `tosslib`의 `TextField` 컴포넌트를 직접 사용하지 않고 `LabeledTextField` 컴포넌트로 래핑하여 사용
   >
   > **WHY?**
   >
   > - **접근성 향상**: `<label>`과 `<input>` 태그를 `htmlFor`와 `id` 속성을 톨해 명시적으로 연결하여 레이블을 클릭하더라도 `<input>`에 포커스가 이동되도록 개선
   >   > 기존 `TextField` 컴포넌트의 경우 `label` prop으로 주입한 문자열 리터럴이 Real DOM에서 `<span>` 태그로 렌더링되어 레이블을 클릭 시 `<input>` 태그로 포커스 이동이 불가

2. `SelectBottomSheet(tosslib)` 컴포넌트 개선

   > `tosslib`의 `SelectBottomSheet` 컴포넌트를 직접 사용하지 않고 `LabeledSelectBottomSheet` 컴포넌트로 래핑하여 사용
   >
   > **WHY?**
   >
   > - **접근성 향상**: 레이블을 클릭 가능한 요소(`role="button"`)로 만들어 레이블 클릭 시 바텀시트가 열리도록 개선
   >   > 기존 `SelectBottomSheet` 컴포넌트의 경우 `label` prop으로 주입한 문자열 리터럴이 단순 텍스트로 렌더링되어 레이블 클릭 시 바텀시트가 열리지 않음
   > - **일관된 UI 패턴**: `LabeledTextField`와 동일한 패턴으로 구현하여 프로젝트 전체의 레이블 스타일과 동작을 일관되게 유지

3. Context API를 활용한 전역 상태 관리 구현

   > React Context API를 사용하여 `SavingsCalculatorProvider`와 `useSavingsCalculatorContext` 구현
   >
   > **WHY?**
   >
   > - **Props Drilling 방지**: 여러 컴포넌트에서 공유되는 상태(`목표 금액`, `월 납입액`, `저축 기간`, `선택된 탭` 등)를 Context로 관리하여 Props 전달의 복잡도 감소

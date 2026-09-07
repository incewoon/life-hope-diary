# 월간 플랜 메모 필기장을 일간 플랜과 동일하게 개편

월간 플랜의 "월간 메모" 필기 영역을 현재의 단순 고정 높이 캔버스에서 일간 플랜과 완전히 같은 방식(고정 크기 보드 + 확장 + 스크롤 + 텍스트 입력 + 배경 선택 + 확대/축소 + 형광펜 포함 전체 도구영역)으로 바꿉니다. `HandwritingCanvas`의 fixed 모드가 이미 이 모든 기능을 포함하므로, 월간 페이지가 이를 사용하도록 연결만 변경합니다.

## 변경 내용

- `src/routes/monthly.$year.$month.tsx`
  - `HandwritingCanvas`에 일간과 동일한 props 연결:
    - `fixed={{ baseWidth, baseHeight, cols, rows, onChange, onFixBase }}` — `canvasBase`, `canvasGrid` 필드 사용 (일간과 동일 규칙: 데이터가 없으면 스크롤 영역에 반응형으로 맞추고, 첫 필기/텍스트 입력 시 그 크기로 고정, 이후 가로/세로 전환해도 유지)
    - `background` / `onBackgroundChange` — `canvasBg` 필드 (없음/격자/도트/가로줄 선택)
    - `textsValue` / `onTextsChange` — `canvasTexts` 필드 (보드 전체 텍스트 입력, 글자 크기·색상 서식)
    - `zoom` / `onZoomChange` — `canvasZoom` 필드 (50%~200%, 10% 단위)
  - 기존 `grid minHeight={520} label="월간 메모"` props 제거
  - `parsePair` 헬퍼를 일간 페이지와 동일하게 추가
- 이에 따라 자동으로 따라오는 것들 (fixed 모드 내장 기능, 추가 작업 없음):
  - 도구영역: 배경 선택 → 필기/타이핑 토글 → 지우개·형광펜·펜 설정(필기 시) / 글자 크기·색상(타이핑 시) → 실행취소/다시실행/전체지우기 → 확대·축소
  - 아래로/오른쪽으로 늘리기 버튼, 두꺼운(22px) 항상 표시 스크롤바, 두 손가락 이동
  - 화면 하단까지 꽉 차는 세로 높이(세로 모드에서는 하단 메뉴바 56px 제외)
  - 배경 무늬도 확대/축소 배율에 따라 함께 스케일

## 기술 메모

- 저장 키는 월간 페이지 ID(`monthlyId`) 기준 `textFields`의 `canvasBase`/`canvasGrid`/`canvasBg`/`canvasTexts`/`canvasZoom` — 일간과 필드명은 같지만 페이지가 달라 데이터 간섭 없음.
- 기존 월간 메모 stroke 데이터는 그대로 유지됩니다. 다만 예전에는 그릴 당시 컨테이너 폭 기준으로 저장되어, fixed 전환 후 새 기준 폭과 다르면 전체 크기가 조금 달라 보일 수 있습니다(파괴적 마이그레이션 없음, 일간 전환 때와 동일한 허용 범위).
- 레이아웃(달력 · 체크리스트 · 메모 3분할 그리드)은 유지하되, 좁은 화면에서는 메모가 아래로 쌓이는 현행 반응형 그대로입니다.

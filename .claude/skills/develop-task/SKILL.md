---
name: develop-task
description: 태스크명을 받아 헥사고날 아키텍처에 맞게 코드를 생성하고 태스크 상태를 업데이트합니다
allowed-tools: Read, Write, Edit, Bash
---

태스크: $ARGUMENTS

## 1. 컨텍스트 수집

아래 파일들을 읽어서 컨텍스트를 파악해줘:
- CLAUDE.md — 아키텍처 규칙, 명명 규칙
- .tasks/backlog.md — 해당 태스크 상세 확인
- .tasks/design/ — 관련 화면 설계가 있으면 참고
- 연관된 기존 파일 (같은 도메인의 기존 코드 패턴 참고)

## 2. 태스크 레이어 판단

태스크명의 앞 태그로 구현할 레이어를 판단:
- `[Domain]` → `src/core/domain/`
- `[UseCase]` → `src/core/use-cases/`
- `[Adapter]` → `src/adapters/out/`
- `[UI]` → `src/adapters/in/`
- `[Test]` → 테스트 파일

## 3. 헥사고날 아키텍처 규칙에 맞게 구현

### [Domain] 태스크인 경우
- `entities/` : 순수 타입/인터페이스만 (로직 없음)
- `ports/in/` : 유스케이스 인터페이스
- `ports/out/` : 저장소 인터페이스
- 외부 라이브러리 import 금지 (React, Zustand 등)

### [UseCase] 태스크인 경우
- 포트 인터페이스를 구현
- 순수 TypeScript (React 의존성 없음)
- 생성자 주입 패턴 사용

### [Adapter] 태스크인 경우
- Out: API 호출 또는 Zustand 스토어 구현
- In: 훅에서 유스케이스를 주입받아 사용

### [UI] 태스크인 경우
- Page 컴포넌트: 훅만 호출, 레이아웃 담당
- 컴포넌트: props로만 데이터 받음 (상태 없음 원칙)
- 훅: 유스케이스 or 스토어 연결

## 4. 코드 작성 후 검증

```bash
npx tsc --noEmit
```
타입 오류가 있으면 수정 후 다시 확인.

## 5. 태스크 상태 업데이트

.tasks/backlog.md 에서 해당 태스크를 찾아:
- `- [ ]` → `- [x]` 로 변경
- .tasks/in-progress.md 에 아래 형식으로 추가:

```md
- [x] $ARGUMENTS | 완료: YYYY-MM-DD
  - 생성/수정한 파일 목록
```

## 6. 구현 요약 출력

- 생성/수정된 파일 목록
- 핵심 구현 내용 2~3줄 요약
- 다음 권장 태스크: `/develop-task "다음 태스크명"` 또는 `/test "구현한 파일명"`

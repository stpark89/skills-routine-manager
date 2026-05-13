---
name: iterate
description: 테스트 결과와 현재 태스크 상태를 분석하여 수정 또는 기획 변경 방향을 제시합니다
allowed-tools: Read, Write, Edit, Bash
---

## 1. 현재 상태 전체 파악

아래 파일을 모두 읽어줘:
- .tasks/backlog.md
- .tasks/in-progress.md
- .tasks/done.md
- .tasks/design/ (있는 파일 모두)
- CLAUDE.md

## 2. 타입 체크 및 테스트 실행

```bash
npx tsc --noEmit
npm test -- --reporter=verbose
```

## 3. 현황 분석

### 태스크 현황

| 상태 | 수량 |
|------|------|
| 완료 (done) | N개 |
| 진행중 (in-progress) | N개 |
| 잔여 (backlog) | N개 |
| 전체 진행률 | N% |

### 테스트 현황

| 구분 | 통과 | 실패 |
|------|------|------|
| 단위 테스트 | N | N |
| 컴포넌트 테스트 | N | N |
| 시나리오 테스트 | N | N |

### 타입 오류

오류가 있으면 목록 정리.

## 4. 판단 및 액션 결정

아래 기준으로 다음 액션을 결정해줘:

### Case A — 테스트 실패 (코드 버그)
- 원인 분석 후 즉시 수정
- 수정 완료 후 테스트 재실행

### Case B — 테스트 실패 (기획 불일치)
- 어느 부분이 기획과 다른지 설명
- `.tasks/design/` 파일 업데이트 제안
- `/design-ui "화면명"` 재실행 권장

### Case C — 테스트 통과, 잔여 태스크 있음
- 다음 우선순위 태스크 제안
- `/develop-task "다음 태스크"` 실행 안내

### Case D — 테스트 통과, 모든 태스크 완료
- 빌드 준비 체크 권장
- `/build-check` 실행 안내

## 5. 이터레이션 로그 기록

`.tasks/iterate-log.md` 에 아래 형식으로 누적 기록:

```md
## YYYY-MM-DD HH:MM 이터레이션

- 진행률: N%
- 테스트: 통과 N / 실패 N
- 결정 사항: (위 Case 중 어느 것인지)
- 다음 액션: ...
```

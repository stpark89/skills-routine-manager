---
name: plan-features
description: 기능 설명을 받아 태스크 목록, 메뉴 구조, 화면 목록, 일정을 생성하고 .tasks/backlog.md에 기록합니다
allowed-tools: Read, Write, Edit, Bash
---

기능/프로젝트 설명: $ARGUMENTS

## 1. 현재 상태 파악

.tasks/backlog.md, CLAUDE.md 를 읽어서 기존 컨텍스트를 파악해줘.

## 2. 요구사항 분석

입력받은 설명을 기반으로 아래를 도출해줘:

### 메뉴/화면 목록
전체 화면 구조를 계층형으로 정리:
```
- 메인
  - 화면A
  - 화면B
- 설정
  - 화면C
```

### 태스크 목록 추출

기능을 아래 기준으로 태스크로 분해:
- 레이어별로 구분 (Domain / UseCase / Adapter)
- 화면별로 구분
- 크기: 각 태스크는 2~4시간 내에 완료 가능한 단위

### 우선순위 분류

| 우선순위 | 기준 |
|----------|------|
| P0 | 핵심 기능 (이게 없으면 동작 안 함) |
| P1 | 중요 기능 (있어야 완성도 있음) |
| P2 | 부가 기능 (나중에 해도 됨) |

## 3. .tasks/backlog.md 업데이트

아래 형식으로 추가:

```md
## [기능명] — YYYY-MM-DD 등록

### 📱 화면/메뉴 구조
(계층형 목록)

### 📋 태스크 목록

#### P0 — 핵심
- [ ] [Domain] User 엔티티 타입 정의 | 0.5h
- [ ] [UseCase] GetUserListUseCase 구현 | 1h
- [ ] [Adapter] userStore Zustand 구현 | 1h
- [ ] [UI] UserListPage 화면 구현 | 2h

#### P1 — 중요
- [ ] [UI] UserDetailPage 구현 | 2h
- [ ] [Test] UserService 단위 테스트 | 1h

#### P2 — 부가
- [ ] [UI] 필터/검색 기능 | 2h
```

## 4. 일정 요약 출력

전체 예상 소요 시간과 권장 개발 순서를 출력해줘.

## 5. 다음 단계 안내

P0 태스크 중 UI가 필요한 첫 번째 화면을 선택해서:
`/design-ui "화면명"` 실행을 권장해줘.

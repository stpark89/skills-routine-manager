# routine-manager 개발 가이드

## 아키텍처: 헥사고날 (Ports & Adapters)

의존성 방향: adapters → core (core는 외부를 모름)

| 레이어 | 위치 | 역할 |
|--------|------|------|
| Domain | src/core/domain/ | 엔티티, 포트 인터페이스 |
| UseCase | src/core/use-cases/ | 비즈니스 로직 (순수 TS) |
| In-Adapter | src/adapters/in/ | 컴포넌트, 훅, 페이지 |
| Out-Adapter | src/adapters/out/ | API, Zustand 스토어 |

## 폴더 구조

```
src/
├── core/
│   ├── domain/
│   │   ├── entities/       # 비즈니스 엔티티 (타입/인터페이스만)
│   │   └── ports/
│   │       ├── in/         # 입력 포트: 유스케이스 인터페이스
│   │       └── out/        # 출력 포트: 저장소 인터페이스
│   └── use-cases/          # 유스케이스 구현
├── adapters/
│   ├── in/
│   │   ├── components/     # 공통 컴포넌트
│   │   ├── hooks/          # 유스케이스 연결 훅
│   │   └── pages/          # 페이지 (라우트 단위)
│   └── out/
│       ├── api/            # 외부 API 호출
│       └── stores/         # Zustand 스토어
└── infrastructure/
    ├── config/
    └── router/
```

## 명명 규칙

| 대상 | 규칙 | 예시 |
|------|------|------|
| 컴포넌트 | PascalCase | RoutineCard.tsx |
| 훅 | use + PascalCase | useRoutineList.ts |
| 유스케이스 | PascalCase + UseCase | CreateRoutineUseCase.ts |
| 포트 인터페이스 | PascalCase + Port | RoutineRepositoryPort.ts |
| Zustand 스토어 | camelCase + Store | routineStore.ts |
| 타입/인터페이스 | PascalCase | Routine, CreateRoutineInput |

## 새 기능 추가 순서

1. `core/domain/entities/` → 타입 정의
2. `core/domain/ports/out/` → 저장소 인터페이스
3. `core/domain/ports/in/` → 유스케이스 인터페이스
4. `core/use-cases/` → 비즈니스 로직
5. `adapters/out/stores/` → Zustand 스토어
6. `adapters/in/hooks/` → 유스케이스 연결 훅
7. `adapters/in/pages/` + `components/` → UI

## 개발 명령어

```bash
npm run dev       # 개발 서버
npm run build     # 빌드
npm test          # 테스트
npm run lint      # 타입 체크
```

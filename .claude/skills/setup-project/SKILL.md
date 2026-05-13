---
name: setup-project
description: React + TypeScript + Vite + 헥사고날 아키텍처 + Zustand 기반 프로젝트를 생성합니다
allowed-tools: Bash, Write, Read, Edit
---

프로젝트명: $ARGUMENTS

아래 순서로 프로젝트를 생성해줘.

## 1. Vite 프로젝트 생성 및 의존성 설치

```bash
npm create vite@latest $ARGUMENTS -- --template react-ts
cd $ARGUMENTS
npm install
npm install zustand react-router-dom
npm install -D vitest @testing-library/react @testing-library/user-event @testing-library/jest-dom jsdom @types/node
```

## 2. 헥사고날 아키텍처 디렉토리 구조 생성

아래 구조를 만들고, 각 폴더에 .gitkeep 파일 생성:

```
src/
├── core/
│   ├── domain/
│   │   ├── entities/       # 비즈니스 엔티티 (타입/인터페이스만)
│   │   └── ports/
│   │       ├── in/         # 입력 포트: 유스케이스 인터페이스
│   │       └── out/        # 출력 포트: 저장소 인터페이스
│   └── use-cases/          # 유스케이스 구현 (순수 비즈니스 로직)
├── adapters/
│   ├── in/
│   │   ├── components/     # React 공통 컴포넌트
│   │   ├── hooks/          # 유스케이스를 React에 연결하는 훅
│   │   └── pages/          # 페이지 컴포넌트 (라우트 단위)
│   └── out/
│       ├── api/            # 외부 API 호출
│       └── stores/         # Zustand 스토어
└── infrastructure/
    ├── config/             # 환경설정
    └── router/             # 라우터 설정
```

## 3. vite.config.ts 경로 alias 설정

`@/` → `src/` alias를 추가하고, vitest 설정 포함:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': resolve(__dirname, 'src') },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test-setup.ts',
  },
})
```

`src/test-setup.ts` 파일도 생성:
```ts
import '@testing-library/jest-dom'
```

## 4. tsconfig.json paths 추가

```json
{
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] }
  }
}
```

## 5. CLAUDE.md 생성

프로젝트 루트에 아래 내용으로 CLAUDE.md 생성:

```md
# [프로젝트명] 개발 가이드

## 아키텍처: 헥사고날 (Ports & Adapters)

의존성 방향: adapters → core (core는 외부를 모름)

| 레이어 | 위치 | 역할 |
|--------|------|------|
| Domain | src/core/domain/ | 엔티티, 포트 인터페이스 |
| UseCase | src/core/use-cases/ | 비즈니스 로직 (순수 TS) |
| In-Adapter | src/adapters/in/ | 컴포넌트, 훅, 페이지 |
| Out-Adapter | src/adapters/out/ | API, Zustand 스토어 |

## 명명 규칙

| 대상 | 규칙 | 예시 |
|------|------|------|
| 컴포넌트 | PascalCase | UserCard.tsx |
| 훅 | camelCase + use 접두사 | useUserList.ts |
| 유스케이스 | PascalCase + UseCase | GetUserListUseCase.ts |
| 포트(인터페이스) | PascalCase + Port | UserRepositoryPort.ts |
| 스토어 | camelCase + Store | userStore.ts |
| 타입/인터페이스 | PascalCase | User, CreateUserInput |

## 새 기능 추가 순서

1. `core/domain/entities/` → 타입 정의
2. `core/domain/ports/out/` → 저장소 인터페이스
3. `core/domain/ports/in/` → 유스케이스 인터페이스
4. `core/use-cases/` → 비즈니스 로직 구현
5. `adapters/out/` → API 또는 스토어 구현
6. `adapters/in/hooks/` → 유스케이스 연결 훅
7. `adapters/in/components/` + `pages/` → UI 구현

## 개발 명령어

```bash
npm run dev       # 개발 서버
npm run build     # 빌드
npm run test      # 테스트 전체 실행
npm run test:watch # 테스트 watch 모드
npx tsc --noEmit  # 타입 체크
```
```

## 6. .tasks/ 디렉토리 초기화

아래 3개 파일 생성:

**.tasks/backlog.md** — 할 일 목록
**.tasks/in-progress.md** — 진행 중
**.tasks/done.md** — 완료

각 파일에 헤더만 작성:
```md
# [상태명]
<!-- /plan-features 로 태스크를 추가하세요 -->
```

## 7. 완료 보고

생성 완료 후 아래를 출력:
- `tree src/ -I node_modules` 결과
- 다음 단계 안내: `/plan-features "만들고 싶은 기능 설명"` 실행 안내

# HomePage 설계

## 와이어프레임

```
┌─────────────────────────────────────┐
│  🗓️  오늘의 루틴   2026년 5월 13일   │
├─────────────────────────────────────┤
│  완료 3 / 전체 5        진행률 ██░░ 60%│
├─────────────────────────────────────┤
│  ┌───────────────────────────────┐  │
│  │ ☐  아침 스트레칭       🟡 보통 │  │
│  │    06:00 · 15분                │  │
│  └───────────────────────────────┘  │
│  ┌───────────────────────────────┐  │
│  │ ☑  물 2L 마시기        🟢 쉬움 │  │
│  │    완료                        │  │
│  └───────────────────────────────┘  │
│  ┌───────────────────────────────┐  │
│  │ ☐  30분 독서           🔴 어려움│  │
│  │    22:00 · 30분                │  │
│  └───────────────────────────────┘  │
│                                     │
│           [ + 루틴 추가 ]            │
├─────────────────────────────────────┤
│  🏠 홈  📋 내루틴  🔍 탐색  🏆 랭킹 │
└─────────────────────────────────────┘
```

## 컴포넌트 트리

```
pages/HomePage.tsx
├── hooks/useToday.ts
└── components/
    ├── TodayHeader.tsx
    ├── RoutineCheckList.tsx
    │   └── RoutineCheckItem.tsx
    └── AddRoutineButton.tsx
```

## 상태 설계

```ts
interface RoutineState {
  routines: Routine[]
  todayLogs: RoutineLog[]
  isLoading: boolean
}

interface UseTodayReturn {
  todayRoutines: Routine[]
  logs: RoutineLog[]
  completedCount: number
  totalCount: number
  progressRate: number
  toggleCheck: (routineId: string) => void
}
```

## 데이터 흐름

```
GetTodayRoutinesUseCase (core)
  └─ routineStore (adapters/out/stores)
       └─ useToday hook (adapters/in/hooks)
            └─ HomePage
                 ├─ TodayHeader      ← progressRate
                 └─ RoutineCheckList ← todayRoutines + logs + toggleCheck
```

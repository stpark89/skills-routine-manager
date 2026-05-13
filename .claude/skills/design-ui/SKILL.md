---
name: design-ui
description: 화면명을 받아 와이어프레임, 컴포넌트 구조, 상태 설계를 생성합니다
allowed-tools: Read, Write, Bash
---

화면명: $ARGUMENTS

## 1. 컨텍스트 파악

CLAUDE.md와 .tasks/backlog.md 를 읽어서 해당 화면의 요구사항을 파악해줘.

## 2. 와이어프레임 (ASCII)

아래처럼 ASCII로 화면 레이아웃을 그려줘:

```
┌─────────────────────────────────────┐
│  헤더 / 네비게이션                    │
├─────────────────────────────────────┤
│  [검색바____________] [+ 추가]        │
├─────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐         │
│  │  카드 1   │  │  카드 2  │         │
│  │ 제목      │  │ 제목     │         │
│  │ 부제목    │  │ 부제목   │         │
│  └──────────┘  └──────────┘         │
├─────────────────────────────────────┤
│  페이지네이션:  < 1 2 3 >            │
└─────────────────────────────────────┘
```

## 3. 컴포넌트 트리 설계

CLAUDE.md의 헥사고날 아키텍처에 맞게 컴포넌트를 설계:

```
pages/$ARGUMENTSPage.tsx
├── hooks/use$ARGUMENTS.ts          ← 유스케이스 연결
└── components/
    ├── $ARGUMENTSList.tsx
    │   └── $ARGUMENTSCard.tsx
    ├── $ARGUMENTSFilter.tsx
    └── $ARGUMENTSForm.tsx          ← 모달 또는 별도 페이지
```

## 4. 상태 설계

해당 화면에서 필요한 상태를 정의:

```ts
// Zustand 스토어 상태
interface [화면명]State {
  items: Item[];
  isLoading: boolean;
  selectedItem: Item | null;
  filter: FilterType;
}

// 로컬 상태 (컴포넌트)
const [isModalOpen, setIsModalOpen] = useState(false);
```

## 5. 유스케이스 → 훅 → 컴포넌트 데이터 흐름

```
UseCase (core)
  └─ Store (adapters/out/stores)
       └─ Hook (adapters/in/hooks)
            └─ Page → Components (adapters/in/pages, components)
```

각 레이어에서 어떤 데이터가 흐르는지 구체적으로 작성.

## 6. 디자인 명세 파일 저장

`.tasks/design/$ARGUMENTS.md` 파일로 저장 (위 내용 전체 포함).

## 7. 다음 단계 안내

설계가 확인되면:
`/develop-task "[P0 첫 번째 태스크명]"` 실행을 권장해줘.

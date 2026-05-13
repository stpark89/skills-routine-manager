# Backlog

## 루틴 관리 앱 — 2026-05-13 등록

### 📱 화면/메뉴 구조

```
루틴 관리 앱
├── 홈 (오늘의 루틴)
│   └── 오늘 루틴 목록 + 체크
├── 내 루틴
│   ├── 루틴 목록
│   ├── 루틴 생성/수정
│   └── 월별 통계
├── 탐색 (공유 루틴)
│   ├── 공개 루틴 목록
│   ├── 루틴 상세/미리보기
│   └── 가져오기 (복사 or 그대로 따르기)
├── 랭킹
│   └── 전체 랭킹 (점수 기준)
└── 프로필
    ├── 내 정보
    └── 루틴 공개/비공개 설정
```

---

### 📋 태스크 목록

#### P0 — 핵심 (없으면 동작 안 함)

- [x] [Domain] Routine 엔티티 타입 정의 (id, title, description, difficulty, isPublic, ownerId, tags) | 0.5h
- [x] [Domain] RoutineLog 엔티티 타입 정의 (routineId, date, isDone, photoUrl?) | 0.5h
- [x] [Domain] RoutineRepositoryPort 인터페이스 정의 | 0.5h
- [x] [Domain] RoutineLogRepositoryPort 인터페이스 정의 | 0.5h
- [x] [UseCase] GetTodayRoutinesUseCase — 오늘 루틴 목록 조회 | 1h
- [x] [UseCase] CheckRoutineUseCase — 루틴 완료 체크/해제 | 1h
- [x] [UseCase] CreateRoutineUseCase — 루틴 생성 | 1h
- [x] [UseCase] UpdateRoutineUseCase — 루틴 수정 | 0.5h
- [x] [UseCase] DeleteRoutineUseCase — 루틴 삭제 | 0.5h
- [x] [Adapter] routineStore Zustand 구현 (CRUD + 오늘 체크 상태) | 1.5h
- [ ] [Adapter] localStorage 기반 RoutineRepository 구현 | 1h
- [x] [UI] 하단 탭 네비게이션 레이아웃 구현 | 1h
- [x] [UI] HomePage — 오늘의 루틴 목록 + 체크 | 2h
- [x] [UI] RoutineListPage — 내 루틴 목록 | 1.5h
- [x] [UI] RoutineFormPage — 루틴 생성/수정 폼 | 2h

#### P1 — 중요

- [x] [Domain] UserScore 엔티티 타입 정의 (userId, totalScore, completedCount) | 0.5h
- [x] [UseCase] GetMonthlyStatsUseCase — 월별 수행 통계 조회 | 1h
- [x] [UseCase] GetRankingUseCase — 랭킹 목록 조회 (점수 기준) | 1h
- [x] [UseCase] PublishRoutineUseCase — 루틴 공개 설정 | 0.5h
- [x] [UseCase] CopyRoutineUseCase — 공개 루틴 가져오기 (복사) | 1h
- [x] [Adapter] rankingStore Zustand 구현 | 1h
- [x] [UI] MonthlyStatsPage — 월별 수행 현황 (달력) | 2.5h
- [x] [UI] ExplorePage — 공개 루틴 탐색 목록 | 2h
- [ ] [UI] RoutineDetailPage — 루틴 상세 + 가져오기 버튼 | 1.5h
- [x] [UI] RankingPage — 랭킹 목록 | 1.5h
- [x] [Test] GetTodayRoutinesUseCase 단위 테스트 | 1h
- [x] [Test] CheckRoutineUseCase 단위 테스트 | 1h
- [x] [Test] RoutineCheckItem 컴포넌트 테스트 | 1.5h

#### P2 — 부가

- [ ] [Domain] RoutinePhoto 엔티티 타입 정의 (검증용 사진) | 0.5h
- [ ] [UseCase] UploadVerificationPhotoUseCase — 수행 인증 사진 업로드 | 2h
- [ ] [Adapter] 파일 업로드 API 어댑터 | 1.5h
- [ ] [UI] 사진 인증 업로드 UI (카메라/갤러리) | 2h
- [ ] [UI] ProfilePage — 내 정보 + 통계 요약 | 1.5h
- [ ] [Test] CopyRoutineUseCase 단위 테스트 | 1h
- [ ] [Test] RankingPage 시나리오 테스트 | 1h

---

### ⏱ 진행 현황 (2026-05-13 기준)

| 우선순위 | 전체 | 완료 | 잔여 |
|----------|------|------|------|
| P0 | 15개 | 14개 | 1개 |
| P1 | 13개 | 11개 | 2개 |
| P2 | 7개 | 0개 | 7개 |
| **합계** | **35개** | **25개** | **10개** |

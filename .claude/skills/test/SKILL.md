---
name: test
description: 대상 파일/기능에 대한 단위·시나리오·통합 테스트를 작성하고 실행합니다
allowed-tools: Read, Write, Edit, Bash
---

테스트 대상: $ARGUMENTS

## 1. 대상 파일 파악

`$ARGUMENTS` 와 연관된 파일들을 읽고 테스트할 내용을 파악해줘.
- 비즈니스 로직이 있는 파일: 단위 테스트
- 컴포넌트 파일: 렌더링 + 인터랙션 테스트
- 유스케이스 파일: 시나리오 테스트

## 2. 테스트 파일 작성

### 단위 테스트 (UseCase, Service)

파일 위치: 테스트 대상과 같은 폴더, `*.test.ts`

```ts
import { describe, it, expect, beforeEach } from 'vitest'

describe('$ARGUMENTS', () => {
  beforeEach(() => {
    // 초기화
  })

  describe('정상 케이스', () => {
    it('should ...', () => {
      // given
      // when
      // then
      expect(...).toBe(...)
    })
  })

  describe('에러 케이스', () => {
    it('should throw when ...', () => {
      expect(() => ...).toThrow('...')
    })
  })

  describe('엣지 케이스', () => {
    it('should handle empty input', () => { ... })
    it('should handle null', () => { ... })
  })
})
```

### 컴포넌트 테스트 (React)

파일 위치: 컴포넌트와 같은 폴더, `*.test.tsx`

```tsx
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

describe('$ARGUMENTS Component', () => {
  it('renders correctly', () => {
    render(<Component />)
    expect(screen.getByText('...')).toBeInTheDocument()
  })

  it('handles user interaction', async () => {
    const user = userEvent.setup()
    render(<Component />)
    await user.click(screen.getByRole('button', { name: '...' }))
    expect(screen.getByText('...')).toBeVisible()
  })
})
```

### 시나리오 테스트 (E2E 흐름)

사용자 관점의 전체 흐름:
```ts
describe('시나리오: [기능명] 전체 흐름', () => {
  it('사용자가 X를 하면 Y가 되어야 한다', async () => {
    // 1단계: 초기 상태
    // 2단계: 사용자 행동
    // 3단계: 결과 검증
  })
})
```

## 3. 테스트 실행

```bash
npm test -- --reporter=verbose
```

## 4. 결과 분석 및 보고

실행 결과를 아래 형식으로 정리:

```
✅ 통과: N개
❌ 실패: N개

실패 목록:
- 테스트명: 실패 원인
```

## 5. 실패 시 처리

- 테스트 실패 원인 분석
- 코드 버그라면 즉시 수정 후 재실행
- 기획 변경이 필요하다면 `/iterate` 실행 권장

## 6. 전체 통과 시 태스크 완료 처리

.tasks/in-progress.md 에서 해당 태스크를 .tasks/done.md 로 이동:

```md
## YYYY-MM-DD 완료
- [x] $ARGUMENTS
  - 테스트: 단위 N개, 시나리오 N개 — 전체 통과
```

다음 단계: `/develop-task "다음 태스크"` 또는 `/build-check` 실행 안내

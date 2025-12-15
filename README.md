# NodeJS Benchmark Workspace

이 프로젝트는 `pnpm`과 `vitest`를 사용한 범용 성능 측정용 벤치마킹 환경입니다.

## 시작하기

1. 의존성 설치:
   ```bash
   pnpm install
   ```

2. 벤치마크 실행:
   ```bash
   pnpm bench
   ```

## 사용 방법

`benchmarks` 폴더 안에 `*.bench.ts` 형식으로 파일을 생성하여 성능 테스트 코드를 작성하세요.

### 예시 코드 (`benchmarks/example.bench.ts`)

```typescript
import { describe, bench } from 'vitest'

describe('My Benchmark', () => {
  bench('test case A', () => {
    // ... logic A
  })

  bench('test case B', () => {
    // ... logic B
  })
})
```

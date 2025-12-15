import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // 벤치마크 테스트 파일 패턴 설정
    include: ['**/*.{bench,benchmark}.?(c|m)[jt]s?(x)'],
    reporters: ['default', 'verbose'],
  },
});

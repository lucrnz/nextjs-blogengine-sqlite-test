# Testing

No automated test framework is configured yet.

If you add tests, align on a runner (Vitest or Jest) and add a `pnpm test`
script in `package.json`. Place tests near features (example:
`src/features/posts/__tests__/editor.test.ts`) and note manual verification in
PRs when tests are not present.

<img src="assets/icon.svg" width="64" height="64" alt="">

# insert

A design system, built with TypeScript and [Bun](https://bun.sh).

## Requirements

- Bun 1.5.0, from `packageManager`
- Node.js 22.18 or later, which oxlint and oxfmt use to load their TypeScript configs

## Develop

```bash
bun install
bun run check
```

| Script                 | What it does                               |
| ---------------------- | ------------------------------------------ |
| `bun run check`        | Typecheck, lint, and check formatting      |
| `bun run typecheck`    | Typecheck with `tsc`                       |
| `bun run lint`         | Lint with oxlint                           |
| `bun run lint:fix`     | Lint and apply fixes                       |
| `bun run format`       | Format with oxfmt                          |
| `bun run format:check` | Check formatting without changing any file |

Lint and format rules come from [`@sitaggart/lint-config`](https://github.com/SiTaggart/lint-config).

## License

[MIT](LICENSE)

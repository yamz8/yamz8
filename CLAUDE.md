@AGENTS.md

## Project notes

- This repo is both the GitHub profile README (`README.md`) and the yamz8.com site (Next.js App Router in `app/`). Editing the README doesn't affect the site.
- Use pnpm. Before finishing a change, run `pnpm lint`, `pnpm typecheck` and `pnpm build`.
- Blog posts are MDX files in `app/blog/posts/` with `title`, `publishedAt` and `summary` frontmatter.
- TypeScript is installed twice on purpose: `@typescript/native` is TypeScript 7 (the `tsc` used by `pnpm typecheck` and `next build`), and `typescript` is an alias for TypeScript 6 because typescript-eslint doesn't support 7.0's missing API. Drop the alias once typescript-eslint supports TypeScript 7.1.

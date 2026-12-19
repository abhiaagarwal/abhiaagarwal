# Abhi Agarwal

Use mise to install Node.js and the pnpm version in `package.json`.

```sh
mise trust
mise install node pnpm
mise exec -- pnpm install --frozen-lockfile
mise exec -- pnpm dev
mise exec -- pnpm lint
mise exec -- pnpm check
mise exec -- pnpm build
```

For Cloudflare Pages, set `NODE_VERSION` to `26.15.1` and `PNPM_VERSION` to
`12.30.1`, use `pnpm build` as the build command, and publish `dist`.

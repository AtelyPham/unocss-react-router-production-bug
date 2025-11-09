# UnoCSS Production Build Bug Reproduction

This repository demonstrates a bug in UnoCSS where CSS classes are not generated in production builds when using:
- UnoCSS Vite plugin (global mode)
- React Router 7 with Vite Environment API (`unstable_viteEnvironmentApi`)
- Cloudflare Vite plugin

## Bug Description

**Problem**: UnoCSS fails to generate utility classes in production builds, resulting in unstyled components.

**Root Cause**: The UnoCSS Vite plugin in global mode fails to find the `vite:css-post` plugin when using React Router 7's Vite Environment API. This causes CSS generation to be silently skipped.

**Warning in build output**:
```
[plugin unocss:global:build:generate] [unocss] failed to find vite:css-post plugin. It might be an internal bug of UnoCSS
```

## Reproduction Steps

### 1. Install dependencies
```bash
pnpm install
```

### 2. Run development mode (works correctly ✅)
```bash
pnpm dev
```
Visit the app - all utility classes are applied correctly.

### 3. Build for production (fails ❌)
```bash
pnpm build
```

### 4. Verify the bug

Check the generated CSS file size:
```bash
ls -lh build/client/assets/*.css
```

Expected: ~5KB+ of utility classes
Actual: ~0.05 KB (only layer markers)

Check CSS contents:
```bash
cat build/client/assets/root-*.css
```

Expected: All utility classes (flex, bg-white, text-3xl, etc.)
Actual: Only `#--unocss--{layer:__ALL__;escape-view:\"'\`\\}`

Search for missing classes:
```bash
grep -E "(flex|bg-white|text-3xl)" build/client/assets/*.css
```

Expected: Classes found
Actual: No matches (classes are missing)

## Workaround

Add `mode: 'per-module'` to UnoCSS config in `vite.config.ts`:

```typescript
unoCss({
  mode: 'per-module', // This fixes the issue
}),
```

Then rebuild:
```bash
pnpm build
```

The CSS file will now be ~5KB+ with all utility classes included.

## Configuration

**Key configuration files:**

- `vite.config.ts` - UnoCSS plugin with global mode (default), React Router plugin, Cloudflare plugin
- `react-router.config.ts` - SSR enabled with `unstable_viteEnvironmentApi: true`
- `uno.config.ts` - UnoCSS presets configuration
- `app/routes/home.tsx` - Component using UnoCSS utility classes

## Technical Details

### UnoCSS Version
`66.5.5`

### Dependencies
- React 19.0.0
- React Router 7.9.5
- Vite 7.1.2
- UnoCSS 66.5.5
- @cloudflare/vite-plugin 1.14.0
- @react-router/dev 7.9.5

### Environment
- Node.js v22.x
- pnpm 10.19.0
- macOS (Darwin 24.6.0)

## Expected Behavior

UnoCSS should either:
1. Work correctly in global mode with Vite Environment API multi-environment setups
2. Fail loudly with a clear error (not a warning) when CSS generation is skipped
3. Auto-detect multi-environment setups and switch to per-module mode
4. Document the incompatibility and recommend per-module mode for this setup

## Related Issue

This bug has been reported to the UnoCSS repository. See the issue for more details and tracking.

## License

MIT

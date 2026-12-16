Below is the step-by-step implementation plan for converting the shared site header to MUI v9. Since you've already run the install, Step 0 is done. No files are modified yet (Plan mode).
Decisions locked in
- Use MUI for AppBar, header controls, nav links, stats, brand.
- Keep the Radix Sheet for the mobile drawer.
- Keep Tailwind + existing design tokens; no CssBaseline, no @mui/icons-material.
- Preserve the current server-shell + client-island render isolation.
Step 0 — Dependencies (already done)
Installed in package.json:
- @mui/material@^9.6.0
- @mui/material-nextjs@^9.6.0
- @emotion/react, @emotion/styled, @emotion/cache
If you ever reinstall from scratch:
npm install @mui/material @mui/material-nextjs @emotion/react @emotion/styled @emotion/cache
The ESLint ERESOLVE warnings from that install are a pre-existing eslint@10 vs eslint-config-next plugin peer-range issue, unrelated to MUI.
Step 1 — Create the MUI theme
New file: src/app/theme.ts
"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  cssVariables: true,
  breakpoints: {
    values: { xs: 0, sm: 640, md: 768, lg: 1024, xl: 1280 },
  },
  palette: {
    mode: "light",
    primary: { main: "#c2410c", dark: "#9a3412", contrastText: "#ffffff" },
    background: { default: "#fafafa", paper: "#ffffff" },
    text: { primary: "#18181b", secondary: "#52525b" },
    divider: "#e4e4e7",
    success: { main: "#15803d" },
    warning: { main: "#b45309" },
    error: { main: "#b91c1c" },
    info: { main: "#1d4ed8" },
  },
  shape: { borderRadius: 8 },
  typography: { fontFamily: "var(--font-geist-sans)" },
});

export default theme;
Key points:
- Breakpoints are set to Tailwind’s values (sm 640, md 768, lg 1024, xl 1280). MUI defaults differ (600/900/1200/1536), which would otherwise shift when the desktop nav and profile controls appear/disappear.
- cssVariables: true avoids SSR flicker.
- fontFamily uses the existing Geist CSS variable (MUI docs recommend a custom-font theme; avoid Roboto here).
- Colors mirror src/app/globals.css.
Step 2 — Create the MUI provider
New file: src/components/providers/mui-provider.tsx
"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import type { ReactNode } from "react";

import theme from "@/app/theme";

export function MuiProvider({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </AppRouterCacheProvider>
  );
}
- Import path is @mui/material-nextjs/v16-appRouter (confirmed available in 9.6.0 for Next 16).
- enableCssLayer: true wraps MUI styles in @layer mui, letting Tailwind utilities override them.
- Keeping this as a single client provider lets the root layout remain a Server Component.
- If @/app/theme import feels wrong from components/, move theme to src/lib/mui-theme.ts; note shared components must not import features/, and src/app import into a client provider is allowed by the architecture test, but moving it to src/lib/ is safest. Recommended: put the theme at src/lib/mui-theme.ts to avoid any app-layer coupling.
Step 3 — Fix CSS layer order
Edit: src/app/globals.css
Put this line at the very top, before @import "tailwindcss";:
@layer theme, base, mui, components, utilities;
@import "tailwindcss";
Required by the MUI Tailwind v4 integration. Order matters: mui must come before components and utilities so Tailwind classes can override MUI styles, and Tailwind preflight stays in base.
Step 4 — Wrap the root layout
Edit: src/app/layout.tsx
- Import MuiProvider.
- Wrap {children} (and keep <Toaster /> where it is, either inside or outside; simplest is inside the provider or right after it):
<body className="flex min-h-full flex-col bg-background text-foreground">
  <MuiProvider>
    {children}
  </MuiProvider>
  <Toaster richColors theme="light" position="top-right" />
</body>
- Do not add CssBaseline.
- Root layout stays a Server Component.
Step 5 — Add a Next Link wrapper for MUI
New file: src/components/layout/mui-link.tsx
"use client";

export { default } from "next/link";
Per the MUI Next.js 16 note: passing next/link directly to component={Link} can trigger “Functions cannot be passed directly to Client Components.” Always use this wrapper:
<Button component={MuiLink} href="/learn">Continue learning</Button>
Step 6 — Convert the header shell
Edit: src/components/layout/site-header.tsx
Keep it a Server Component and keep props (user, stats, logoutAction) unchanged.
- Replace <header> with MUI AppBar + Toolbar:
<AppBar
  position="sticky"
  color="transparent"
  elevation={0}
  sx={{
    zIndex: 40,
    borderBottom: 1,
    borderColor: "divider",
    bgcolor: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(8px)",
    supports: {
      backdropFilter: "blur(8px)",
    },
  }}
>
  <Toolbar
    disableGutters
    sx={{
      width: "100%",
      maxWidth: 1152, // max-w-6xl
      mx: "auto",
      minHeight: 64,
      px: { xs: 2, sm: 3 },
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 1.5,
    }}
  >
    ...
  </Toolbar>
</AppBar>
- Left group: Box sx={{ display: "flex", alignItems: "center", gap: 3 }} wrapping <SiteHeaderBrand /> + <PrimaryDesktopNavigation />.
- Right side stays <SiteHeaderActions ... />.
- Avoid function-valued sx props in this Server Component; keep sx as plain serializable objects. If Next complains about passing props to MUI client components, move the AppBar/Toolbar styling into a small client shell or use className Tailwind utilities for layout and theme tokens for colors.
- Keep zIndex: 40 instead of MUI’s default AppBar z-index (1100) so the existing overlay/sheet layer ordering is preserved.
- The translucent white can instead use a surface palette entry in theme.ts if you want zero raw colors in components.
Step 7 — Convert the brand island
Edit: src/components/layout/site-header-brand.tsx
- Keep "use client", usePathname, isPublicSiteRoute, and the / vs /learn href logic.
- Replace the outer Link with MuiLink or MUI Box component={MuiLink}:
<MuiLink
  href={isPublicRoute ? "/" : "/learn"}
  underline="none"
  sx={{
    display: "flex",
    alignItems: "center",
    gap: 1,
    fontWeight: 900,
    letterSpacing: "-0.025em",
    color: "primary.main",
    borderRadius: 1,
    "&:focus-visible": {
      outline: "2px solid",
      outlineColor: "primary.main",
      outlineOffset: 2,
    },
  }}
>
  <Box
    component="span"
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: 32,
      height: 32,
      borderRadius: 2,
      bgcolor: "primary.main",
      color: "primary.contrastText",
      fontSize: 14,
    }}
  >
    KR
  </Box>
  <Box
    component="span"
    sx={{ display: { xs: "none", sm: "inline" }, ...(isPublicRoute ? {} : {}) }}
  >
    KaratRust
  </Box>
</MuiLink>
For visibility, reproduce the current rule exactly: wordmark is always shown on public routes and hidden below sm on non-public routes. Use sx={{ display: isPublicRoute ? "inline" : { xs: "none", sm: "inline" } }}.
Step 8 — Convert desktop primary navigation
Edit: src/components/layout/primary-desktop-navigation.tsx
- Keep "use client", usePathname, isActiveRoute, PRIMARY_NAV_ITEMS, aria-current, and the ariaLabel prop.
- Replace <nav> with:
<Box
  component="nav"
  aria-label={ariaLabel}
  sx={{
    display: { xs: "none", lg: "flex" },
    alignItems: "center",
    gap: 0.5,
  }}
>
- Replace each Link with MUI Button:
<Button
  key={item.href}
  component={MuiLink}
  href={item.href}
  aria-current={active ? "page" : undefined}
  disableElevation
  sx={{
    px: 1.5,
    py: 1,
    minWidth: 0,
    borderRadius: 2,
    textTransform: "none",
    fontSize: 14,
    fontWeight: 500,
    color: active ? "primary.main" : "text.secondary",
    bgcolor: active ? "var(--brand-soft)" : "transparent",
    "&:hover": {
      bgcolor: active ? "var(--brand-soft)" : "var(--surface-muted)",
      color: active ? "primary.main" : "text.primary",
    },
    "&:focus-visible": {
      outline: "2px solid",
      outlineColor: "primary.main",
      outlineOffset: 2,
    },
  }}
>
  {item.label}
</Button>
- textTransform: "none" is important: MUI Button uppercases text by default and would change the header copy.
- Keep bg-brand-soft etc. expressible via theme variables or existing CSS vars.
Step 9 — Convert header actions island
Edit: src/components/layout/site-header-actions.tsx
Keep "use client", usePathname, isAdmin, all three branches (user + stats on non-landing route, user on landing route, guest), and logoutAction unchanged.
- Wrapper: <Stack direction="row" spacing={0.75} alignItems="center">.
- Stats pill (logged-in, non-landing):
- MUI Box component={MuiLink} with border, borderRadius: 999, px: 1.5, py: 0.75, responsive display: { xs: "none", sm: "flex" }, preserving aria-label.
- Use Sparkles / Flame lucide icons inside Box component="span" with color: "primary.main" and color: "warning.main".
- Profile link: Button component={MuiLink} href="/profile" with startIcon={<UserRound />}, responsive display: { xs: "none", md: "inline-flex" }, preserve truncation (maxWidth: 128, textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap").
- Admin button: IconButton component={MuiLink} href="/admin/courses" with aria-label, title, responsive hidden below md.
- Sign out: keep the <form action={logoutAction}>; inside it use MUI IconButton type="submit" aria-label="Sign out" title="Sign out" with LogOut icon, hidden below md.
- Logged-in on landing: keep the plain name text (Typography variant body2) and Continue learning button.
- Guest: Sign in (ghost/text button, hidden below sm, with LogIn icon) and Start learning (contained button).
- Use MuiLink for every component prop, never raw next/link.
- Add textTransform: "none" on every MUI Button to preserve current label casing.
- Keep <SiteMobileNavigation user={user} logoutAction={logoutAction} /> at the end.
Step 10 — Convert mobile navigation (keep Radix Sheet)
Edit: src/components/layout/site-mobile-navigation.tsx
- Keep the Radix Sheet, menuOpen state, closeMenu, usePathname, public-route labels, and all links/branches untouched in behavior.
- Swap the trigger Button for MUI IconButton with sx={{ display: { xs: "inline-flex", lg: "none" } }}; keep aria-label and aria-expanded, and onClick={() => setMenuOpen(true)}; keep Menu lucide icon.
- Inside the sheet you may swap the plain actions (Sign out, Continue learning, Sign in, Start learning) to MUI Button using the same textTransform: "none" and MuiLink component pattern, or leave them as Tailwind — keeping the Radix Sheet + its existing inner markup is the lowest-risk option.
- Do not replace the Sheet with MUI Drawer in this task; that would require reworking the html:has(body[data-scroll-locked]) scrollbar-gutter rule in globals.css.
Step 11 — Update tests
Edit: src/components/layout/primary-desktop-navigation.test.tsx
- Remove assertions on Tailwind class strings (bg-brand-soft text-brand, text-muted-foreground), since MUI now owns styling.
- Keep/strengthen accessible assertions:
- labels render in PRIMARY_NAV_ITEMS order
- custom aria-label honored
- exactly one aria-current="page" on /courses
- parent route activates on /courses/rust-fundamentals
- no aria-current on /profile
- If MUI SSR in Vitest needs a theme wrapper, add a local helper:
function renderWithTheme(ui: React.ReactElement) {
  return renderToStaticMarkup(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
}
Check, likely no changes needed:
- src/components/layout/site-header-actions.test.tsx — asserts text (120 XP, Ferris, Sign out, Sign in, Start learning). These should still pass; add the ThemeProvider wrapper only if MUI components require theme context in SSR.
- src/components/layout/mobile-navigation.test.tsx — should pass unchanged because the Sheet and inner links are retained.
- If Vitest throws ESM/CJS errors from MUI internals, add server.deps.inline: ["@mui/material", "@mui/system"] in the Vitest config, only if actually needed.
Step 12 — Validate
Run:
npm run check        # typecheck + lint + unit tests
npm run build
npm run test:e2e
Manual browser checks (npm run dev):
- Hard reload on / and /learn: no style flash/FOUC, no hydration warnings in console.
- Guest header on /, logged-in with stats on /learn, logged-in on landing (Continue learning), admin user (shield icon), logout form still works.
- Sticky header + blur + bottom border match before.
- Desktop nav appears at exactly lg (1024px), profile at md (768px), stats at sm (640px), mobile trigger below lg.
- Mobile Sheet still opens/closes and navigates.
- Compare next build output chunk sizes before/after since the header is on every page.
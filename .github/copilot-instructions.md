# Copilot instructions

Use [AGENTS.md](../AGENTS.md) at the repository root as the source of truth for architecture boundaries, commands, database workflows, testing rules, and UI conventions. Do not rely on older database or build instructions that duplicate those rules.

Key current workflows:

- Local app on a Neon development branch: `npm run dev:neon`
- Automated quality gate with SQLite: `npm run check:sqlite`
- Production deploy: handled by GitHub Actions and Vercel using `npm run build:vercel`
- Current roadmap context: `project_implementation_plan_karatrust.md` and `add_feature.md` are historical documents; `AGENTS.md` and `README.md` are current.

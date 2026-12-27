# GitHub Deployment Preparation

Project: Atelier House furniture demo
Developer: SR Code Labs

## Local preparation status

Phase 8 prepares this project for source control only. It does not push to GitHub, create a repository, deploy to Vercel or overwrite remote history.

The repository uses `main` as its local default branch. `.gitignore` excludes dependencies, build output, the portable Windows distribution, archives, local databases, runtime caches, environment files, generated evidence and image-generation working files. Required source, migrations, tests, documentation, public WebP photographs, responsive variants and manifests remain eligible for tracking.

## First upload to a new GitHub repository

Run these commands from `D:/furniture` after creating an empty GitHub repository. Do not use `--force`.

```powershell
git init -b main
git add .
git diff --cached --check
git status --short
git commit -m "Prepare Atelier House demo for hosted deployment"
git remote add origin https://github.com/<account>/<repository>.git
git push -u origin main
```

If a remote already contains history, fetch and inspect it before any push. Reconcile histories explicitly; never force-push this project as part of deployment preparation.

## Safety checks

Before committing, inspect `git status --short`, run the repository secret scan, and confirm that no `.env` file, Supabase service-role key, local database, portable ZIP or generated screenshot is staged. The frontend may contain only the Supabase publishable key when connected mode is deliberately configured; service-role keys must never be committed or exposed to Vite.

## GitHub limits

The accepted portable ZIP and bundled runtime are excluded. The required public furniture assets are retained. A local size scan found no non-ignored application file over GitHub's normal 100 MB individual-file limit; the largest required content is the optimized WebP catalogue set.

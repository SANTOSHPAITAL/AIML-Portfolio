# 1. Setup and daily development

[README](../README.md) · [Architecture](PORTFOLIO_BLUEPRINT.md) · [Next — edit the site](02-content.md)

## Step 1. Check your tools

The commands below use PowerShell. On macOS and Linux, run the same npm scripts with `npm` and change directories with `cd`.

```powershell
git --version
node --version
npm.cmd --version
```

Use Node.js 22 or newer. The development and build commands need Node.js and npm. The optional production preview uses a Python 3 executable named `python`. The browser checks use the Microsoft Edge channel through `playwright-core`.

```powershell
python --version
```

The separate voice test needs a Windows session with both Microsoft Ravi and Microsoft Heera available to Edge. You can develop the site without them.

## Step 2. Open the repository

For a first checkout, run these commands from the parent directory.

```powershell
git clone https://github.com/SANTOSHPAITAL/AIML-Portfolio.git
Set-Location AIML-Portfolio
```

For an existing checkout, open its folder and check the current branch and local changes.

```powershell
git status --short --branch
Get-Item package.json, package-lock.json
```

Both files should be present. If the working tree is clean and you want the latest changes on the current tracked branch, run `git pull --ff-only`. If Git reports diverged history, review the commits before continuing.

## Step 3. Install from the lockfile

```powershell
npm.cmd ci
```

This recreates `node_modules/` from [package-lock.json](../package-lock.json). Run it on first checkout and after dependency changes. You do not need to reinstall after a copy edit.

The current build does not read the two example values in `.env.example`. Leave the example alone. No environment file, cloud account, Python ML package or external AI API is required.

## Step 4. Start development

```powershell
npm.cmd run dev
```

1. Open the URL printed by Next.js, usually [localhost:3000](http://localhost:3000/).
2. Open **Explore projects**. The initial preview should show CordonPlane.
3. Open **Ask SRD** and ask what SRD stands for.
4. Make an edit in [app/page.tsx](../app/page.tsx), save it and check the development tab.
5. Stop the server with **Ctrl C** when finished.

## Step 5. Preview what visitors will receive

```powershell
npm.cmd run build
npm.cmd run preview
```

The build runs Next.js with webpack and generates static files under `out/`. The preview binds to the loopback address on port 3100. Open [the recruiter page](http://127.0.0.1:3100/recruiter/) directly and refresh it. The page should load with the site styles and résumé link.

The preview serves the last export. Rebuild after changing code, content or files under `public/`. Use the development server when you want live updates.

## If something goes wrong

| Symptom | Check |
| --- | --- |
| PowerShell blocks `npm.ps1` | Use the `npm.cmd` commands shown here. |
| npm cannot find `package.json` | Open the directory containing [package.json](../package.json). |
| `npm ci` reports an inconsistent lockfile | Check `git diff -- package.json package-lock.json`. If you intended a dependency change, update both files together with npm. |
| Development port is busy | Use `npm.cmd run dev -- --port 3001` and open the printed URL. |
| Python is available as `python3` | Run `python3 -m http.server 3100 --bind 127.0.0.1 --directory out` after building. |
| Preview gives a directory listing or a 404 | Check `Test-Path out/index.html` and start the preview from the repository root. |
| Port 3100 is busy | Check the existing preview. Stop the server you own before replacing it. Both test scripts target port 3100. |
| An edit is missing | Check which server the browser is using. The YAML and MDX templates under `content/` are reference files. Find the active source in [the editing guide](02-content.md). |

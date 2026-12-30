# 3. Test and release

[Setup](01-setup.md) · [Content guide](02-content.md) · [README](../README.md)

Run commands from the repository root in PowerShell. For documentation-only edits, review the Markdown, links and images, then go to step 5. For site changes, test the generated export before publishing.

## Step 1. Build a clean checkout

Stop the development server. For a new checkout or changed dependencies run `npm.cmd ci` first.

```powershell
npm.cmd run build
```

Wait for a successful build. Then verify a few generated files and start the preview.

```powershell
Get-Item out/index.html, out/recruiter/index.html, out/projects/cordonplane/index.html
npm.cmd run preview
```

Leave this terminal running. Visit [the export](http://127.0.0.1:3100/). A failed build can leave an old export on disk. Fix the first reported error and rebuild before using it.

## Step 2. Run browser checks

In a second terminal at the repository root, run each command separately.

```powershell
npm.cmd test
node tests/narration.cjs
node tests/contact.cjs
```

- [check.cjs](../tests/check.cjs) uses Playwright Core with Microsoft Edge at 1440 × 900 and 390 × 844. Review the route status lines, interaction failures and captures under `test-results/`. A successful run exits with code zero.
- [narration.cjs](../tests/narration.cjs) checks Indian, US and UK English selections on Windows. It verifies the requested locale when a regional voice is absent. It checks sentence progression, cancellation between phrases, voice persistence and SRD pronunciation handling. Listen manually for pacing and clarity.
- The `*.spec.ts` placeholders do not run under `npm test`. See [package.json](../package.json) for the actual scripts.

If the browser cannot connect, check `http://127.0.0.1:3100/` and confirm the preview is running. If Edge cannot launch, check the installed Edge channel. If speech fails, check whether Edge lists Ravi and Heera and can play speech in the current desktop session. Record unavailable voice coverage explicitly.

## Step 3. Review the experience

| Area | Expected result |
| --- | --- |
| Welcome | Greetings rotate, pause and skip work, and the illustration leaves the heading readable on mobile. |
| Navigation | Tab focus is visible. Ctrl K or Cmd K opens commands. Escape dismisses an open panel. |
| Settings | Switch theme, language and transparency. Reload and verify saved choices. Check reduced motion and optional sound. |
| Projects | Try every filter, hover, arrow keys and phone swipe. The selected title, art, logos and destination agree. |
| Profile and research | The résumé opens, paper links reach public records and downloaded citations match their papers. |
| SRD | Ask what SRD means, try a project follow-up, listen, stop and clear the chat. |
| Studio and Lab | Open a linked system directly, select its stages, and change an experiment input. |

### Contact delivery

The Pages build sets `NEXT_PUBLIC_CONTACT_DELIVERY=formsubmit`. Local builds default to Gmail compose so development does not send real email. Set that variable before building to exercise the deployed flow. The contact test intercepts FormSubmit requests and simulates both rejection and acceptance. It also checks the SK watermark and the copy and Gmail fallbacks.

If the recipient in [projects.ts](../lib/projects.ts) changes, the new inbox owner must click **Activate Form** in the email from FormSubmit. Check the spam folder. An accepted request confirms receipt by the service. Verify inbox delivery separately with an authorized test.

## Step 4. Check what becomes public

```powershell
Get-ChildItem public,out -Recurse -File -Filter *.pdf
git status --short
git diff --stat
```

The current site ships one résumé, visible in both directories. Review any extra documents. Keep unpublished papers, private project files, credentials and personal data without publication permission out of source control and the export. Check screenshots for browser UI and unrelated personal details.

## Step 5. Review and push

Check your branch and destination. The following example assumes `main` and the portfolio origin.

```powershell
git status -sb
git remote -v
git fetch origin
git log --oneline HEAD..origin/main
```

If remote commits appear, reconcile them before pushing and retest the combined changes. Stage only intended files. For example, for an edit to the README and content guide, run the following.

```powershell
git add -- README.md docs/02-content.md
git diff --cached --check
git diff --cached --stat
git diff --cached
```

After reviewing the staged changes, commit with a message that describes the update.

```powershell
git commit -m "Document portfolio content updates"
git push origin main
git rev-parse HEAD
git ls-remote origin refs/heads/main
```

The two commit hashes should match. If the push is rejected, inspect the remote changes. Avoid force-pushing over another contributor’s work.

## Step 6. Verify GitHub Pages

1. Push the tested commit to main. [Publish portfolio](../.github/workflows/pages.yml) installs locked dependencies, builds with NEXT_PUBLIC_BASE_PATH set to /AIML-Portfolio and uploads only the exported out directory.
2. Open [Actions](https://github.com/SANTOSHPAITAL/AIML-Portfolio/actions/workflows/pages.yml) and verify both build and deploy succeed for that commit. If needed, use Run workflow on main to retry.
3. Open [the live site](https://santoshpaital.github.io/AIML-Portfolio/). Refresh a project directly, check styles and logos, download the résumé and follow a suggested SRD link.
4. For new internal URLs, use [sitePath](../lib/sitePath.ts) on links and public assets. Default development and preview builds run at the domain root. Leave the base path unset for those builds.
5. If a release introduces a regression, revert the offending commit with git revert, test locally and push the revert to main. Verify the replacement deployment.

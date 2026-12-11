# Refyne portfolio

Static site: plain HTML, CSS and JavaScript. No build step.

## Files
- `index.html` page content
- `styles.css` all styling
- `script.js` animations, video players, thumbnail viewer and work filter tabs
- Images (`.jpg`, `.png`, `.svg`) sit next to `index.html`. To change a picture, replace the file and keep the same name.
- Optional videos: add an `.mp4` next to `index.html` named after a player's `data-file` (for example `raw.mp4` or `refined.mp4`) and that player uses it instead of YouTube.
- `vercel.json`, `package.json` hosting config (no need to edit)

## Deploy
1. Create a GitHub repository and upload everything inside this folder (not the zip itself).
2. On vercel.com choose Add New > Project, import the repository.
3. Framework Preset: Other. Leave Build Command and Output Directory empty. Click Deploy.
4. Add your domain under Project > Settings > Domains.

## Editing later
Change a file on GitHub and commit. Vercel redeploys automatically.

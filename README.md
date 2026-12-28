# Crash • Wipeout!

Open index.html in a desktop browser. Choose BMX or skateboard, then Drop In. W/S controls speed, A/D steers, Space jumps and F bails. R resets and Escape returns to the menu.

## Releasing changes

Run npm ci, edit game.js and template, then run node build.cjs and node test.cjs (requires Chromium at /usr/bin/chromium). Commit the rebuilt index.html alongside the source and push to main.

For every game update, also publish the identical index.html as dist/index.html to the owner's existing private ChatGPT Site named Crash • Wipeout! using Sites. Preserve the existing URL and audience and verify deployment succeeds. GitHub pushes alone do not deploy the Site.

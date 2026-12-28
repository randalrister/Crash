# Crash • Wipeout!

Open index.html in a desktop browser. Choose BMX or skateboard, then Drop In. W/S controls speed, A/D steers, Space jumps and F bails. R resets and Escape returns to the menu.

## Releasing changes

Run npm ci, edit game.js and template, then run node build.cjs and node test.cjs (requires Chromium at /usr/bin/chromium). Commit the rebuilt index.html alongside the source and push to main.

For every game update, also publish the identical index.html as dist/index.html to the owner's existing private ChatGPT Site named Crash • Wipeout! using Sites. Preserve the existing URL and audience and verify deployment succeeds. GitHub pushes alone do not deploy the Site.

Arrow keys also drive and steer. Hold the left mouse button to accelerate and steer by moving to either side of screen center. Hold right to brake. Scroll up to jump, scroll down or middle-click to bail.

During crashes, physics.js runs Cannon at 180 Hz. Each region keeps its strongest closing speed perpendicular to a park surface. Contacts below 1.35 m/s and self-contacts do not score. Injury labels and thresholds are fictional game mechanics.

Run node motion-test.cjs for acceleration and airborne steering checks and node startup-test.cjs to verify the menu stays idle. Numbered report markers correspond to the injury list. Select a marker to locate the injury. The body map is a front projection, including the back marker. Riding uses a simplified slope and traction model with fixed ballistic launch direction. Photographic illustrations and environment textures are generated assets.

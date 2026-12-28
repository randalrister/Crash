# Crash • Wipeout!

Open index.html in a desktop browser. Choose BMX or skateboard, then Drop In. W/S controls speed, A/D steers, Space jumps and F bails. R resets and Escape returns to the menu.

## Releasing changes

Run npm ci, edit game.js, physics.js, report.js and template as needed, then run node build.cjs and node test.cjs (requires Chromium at /usr/bin/chromium). Commit the rebuilt index.html alongside the source and push to main.

For every game update, also publish the identical index.html as dist/index.html to the owner's existing private ChatGPT Site named Crash • Wipeout! using Sites. Preserve the existing URL and audience and verify deployment succeeds. GitHub pushes alone do not deploy the Site.

Arrow keys also drive and steer. Hold the left mouse button to accelerate and steer by moving to either side of screen center. Hold right to brake. Scroll up to jump, scroll down or middle-click to bail.

During crashes, physics.js runs Cannon at 180 Hz. Each region keeps its strongest closing speed perpendicular to a park surface. Contacts below 1.35 m/s and self-contacts do not score. Injury labels and thresholds are fictional game mechanics.

Run node motion-test.cjs for acceleration and airborne steering checks and node startup-test.cjs to verify the menu stays idle. Select a report entry for a close-up or switch between front and rear portraits. Damage is illustrative and localized by impact. Run node damage-test.cjs to check the overlays. Riding uses a simplified slope and traction model with fixed ballistic launch direction. Photographic illustrations and environment textures are generated assets.
Hold W, Up or the left mouse button for a standing sprint on the BMX or a harder kick on the board. Release to return to normal riding.

Drop in and coast down the widening bank. Start on the 26.4 m crest and aim across the full-width launch. All targets are in the landing zone. Run node crest-test.cjs for the packaged controls check. course.js defines the slope and shared obstacle geometry. Arm, thigh and shin fractures have localized illustrative X-rays that can be toggled in the injury report.

Arcade course: 60 m horizontal descent, 48% maximum grade, 5.25 m launch. Coast for the 37 m row, accelerate at the orange lines for 65 m, or accelerate from the start for 95 m. The HUD estimates unobstructed range assuming current throttle. Ground steering self-centers and the launch locks horizontal velocity. Run node motion-test.cjs for 18 fixed-layout reference paths.

Each run shuffles and staggers the targets around those distances. Carts roll across the lanes. Aim for the gold chevron for 150 bonus points. The cyan ring estimates touchdown. Tap Space or scroll up near the lip for extra range.

The strongest impact plays back automatically at 0.35× speed. Skip to see the report or use Slow replay to watch the whole fall. Long bones can bend at the fracture site after a hard collision. Run node replay-test.cjs to check playback and scoring.

The landing rows contain parked cars, dumpsters, shopping carts, crates and picnic tables. Compound rigid bodies are simulated during falls. Body roll and lid movement use visual spring models. Press M or click Sound to mute. Generated effects in sfx/ are embedded at build time. Run node prop-test.cjs to check impacts and resets and node audio-test.cjs to check decoding and playback.
Hard collisions break targets into simulated pieces. Debris is capped at 48 pieces per run. Restarting the run restores the props. Destruction is reported separately from injury points.

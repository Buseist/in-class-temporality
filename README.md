# Opposite Time

A two-world time puzzle built for the NMED3203 "Temporality Works" exercise. One key moves both characters: time flows forward on the left and backward on the right. Get both to the exit at once.

## How to play

- Arrow keys or WASD: move both characters at the same time
- Space: wait one time step
- Z: undo
- R: restart the level

Every move is one time step, and a move into a wall still counts as a step. Hazards move on a loop. On the right they run in reverse, so the same hazard needs different timing in each world. On-screen buttons are available for touch devices.

## Files

- `index.html`: page structure
- `style.css`: styles
- `script.js`: game logic and rendering

## Testing

The game was tested with 2 people. Both were able to load the site, play through the levels, and use all controls (arrow keys, WASD, Space, Z, R and the on-screen buttons). The site worked and the controls responded correctly in both tests.

## AI use

This project was made with the help of Claude (Anthropic), an AI assistant.

- Claude suggested game ideas, and the "Opposite Time" concept was chosen from them.
- Claude wrote the first version of the code (HTML, CSS and JavaScript), including the level designs and the time-reversal mechanic.
- Claude translated the interface from Turkish to English, split the code into separate files, and fixed a keyboard bug where WASD did not work after clicking a button.
- Testing and final review were done by people, not by AI. Claude did not run the game itself.

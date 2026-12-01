# The agent builds a game from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/pumagin/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/pumagin/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

One prompt in, one game out. My AI agent was given a single prompt — *"Build me a tiny browser game: a spaceship dodges falling asteroids. Arrow keys to move. Score for every dodge. One HTML file."* — and built **Asteroid Dodge** ([game.html](game.html), 226 lines, zero dependencies): a canvas game with a deterministic seeded asteroid field, a self-playing autopilot, keyboard controls, score, lives, and particle bursts. The 12.5-second video shows the prompt being typed, the agent working, and the real game running (screen-recorded in headless Chrome — score ticks up as it plays), and ends on make.fun's referral card.

- **Game:** [game.html](game.html) — open it in any browser; Arrow keys / A D to move, R to restart.
- **Video:** `game.mp4` (12.5 s, 1920×1080) — posted on X from [@pumagin](https://x.com/pumagin); its address is in [POST.json](POST.json).
- **Entry program:** [main.ts](main.ts) copies `POST.json` to `/output`, nothing else.

<sub>Entered on [make.fun](https://make.fun/?ref=z9221bm1&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>

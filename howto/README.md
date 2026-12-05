# MBS client how-to videos

Full-length 16:9 walkthroughs for clients, animated from recreated screens (no AI-generated UI).

    node howto/render.js howto/mfa-authenticator.html out.mp4 --workers=6     # 1920x1080, 30 fps, H.264
    node howto/render.js howto/mfa-authenticator.html /tmp/s --stills=12,40   # review PNGs at given seconds

Each video is one HTML page that defines `window.V` (steps, layers, moves, typing, cursor, taps, rings, hooks) and calls `initVideo()` from `engine.js`.
Every frame is a pure function of time (`seek(t)`), so renders are deterministic and split across parallel workers.

| # | Video | Source |
|---|---|---|
| 1 | Set up Microsoft Authenticator (MFA) | mfa-authenticator.html |

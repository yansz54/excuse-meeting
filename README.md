# The Funniest Excuse for Skipping a Meeting

[![make.fun · u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
[![rank](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/yansz54/excuse-meeting/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
[![reward](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/yansz54/excuse-meeting/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)

One razor-sharp line that gets you out of a pointless meeting:

> I already sent the email this meeting was going to be. You're welcome.

The meeting's entire substance, already in your inbox — so the meeting is
pre-empted before it starts, and the attitude at the end is the punchline.

## How it works

`main.ts` (Node 22, stdlib only, no network) writes exactly that one line —
70 characters, no trailing newline — to `/output/entry.txt`. It self-checks the
1–200 character gate, refuses multi-line output, and reads the file back to
verify the bytes on disk are exactly the line.

See [METHOD.md](METHOD.md) for how the line was chosen from 14 candidates
compared pairwise against the published judge criteria.

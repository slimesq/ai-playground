# 0voice AV Study Tracker

A deployable study tracker for the 0voice audio-video learning plan.

## Features

- Responsive workspace with Today, Weekly Plan, and Milestones views
- One-click check-ins with Undo and precise video segment times
- Separate course and career navigation, with 34 course weeks and three reference weeks for materials
- Weekly topics for 0voice, Edoyun videos and Course Studio project work, plus source and completion filters
- Direct next-lesson details, month-grouped week selection, and mobile bottom navigation
- Back/Forward location history with Alt+Left/Right, restoring tasks, views, filters and scroll positions
- Continue from actual progress, including missed sessions and optional early study, while keeping calendar dates intact
- Resume video segments from a saved timestamp and career materials from saved steps
- Course Studio milestones track video, source study and implementation work
- Local cache for offline use
- Server-side sync for multi-device progress sharing
- Optional sync key protection
- Complete backup export and previewed restore, with Undo for restore and reset
- Queued sync that preserves check-ins made during an earlier request, validates acknowledgements, and retries temporary failures
- Refresh progress while the page is visible, resolve open-draft conflicts, and preserve full restores across browser tabs

The frontend lives in `study-tracker.html` (schedule data), `tracker-ui.css` (layout), and `tracker-ui.js` (interaction and sync). Keep these three files together when copying or deploying the project. Open **数据与同步** to manage the sync key and backup files. Previous schedule records remain archived. Compatible video intervals retain their recorded progress. Archived notes, evidence and timestamps remain available in backups.

## Current study plan

The main project is **Course Studio V1.0**. Weekdays cover the original application and the V1.0 implementation. Saturdays cover 0voice streaming media, RTSP and WebRTC. The 267 records cover 244 learning tasks and 23 career tasks. See [the detailed schedule](study-plan.md) for weekly topics and check-in dates.

**Edoyun and Course Studio** cover 165 lessons (84:18:49) in 30 video sessions. Yibo is confirmed complete and retains its six original records. The last four Cloud Teaching sessions fall on December 14, 17, 21 and 24, 2026.

The Course Studio budget is **440 hours** over 22 weeks, with up to four hours per weekday. The original application takes 196 hours and V1.0 takes 228 hours, for 424 scheduled hours. The remaining 16 hours are available for troubleshooting or catch-up and require no check-ins.

| Course Studio work | Reference dates | Hours | Scope |
| --- | --- | ---: | --- |
| Original application | 2026-12-28 to 2027-03-11, around the SRS sessions | 196 | 48 videos, source units 00–33 and an integrated assessment |
| V1.0 units 2.1–2.2 | 2027-02-24 to 2027-03-01 | 14 | Build SRS, publish a test clip with FFmpeg and play it in VLC before source unit 30 |
| V1.0 units 2.3–2.30 | 2027-03-12 to 2027-05-27 | 214 | Trace SRS delivery, implement local output and recovery, add monitoring and run regression tests |

The 48 videos (23:05:23) are grouped by topic into 15 sessions that finish on March 4. Each session counts toward the day's four hours and has a separate check-in from the source work. The 49 source sessions include the assessment. The 58 V1.0 sessions include the early SRS work. All 122 Course Studio records count toward the May 27 milestone.

**0voice covers 98 source videos in 107 sessions (69:26:27 of video)**. The 23 earlier sessions (15:20:00) retain their dates and IDs. The remaining 84 sessions keep their IDs and playback intervals across 24 Saturdays. Each Saturday has three or four sessions, averaging 2 hours 17 minutes and taking up to 2 hours 40 minutes. Sundays stay flexible.

| Block | Sessions | Reference dates | Video duration |
| --- | ---: | --- | ---: |
| A · RTMP, recording, mixing, SRS and HTTP-FLV | 1–36 | 2026-12-19 to 2027-02-27 | 23:24:40 |
| B · RTSP, RTP/RTCP and ZLMediaKit | 37–54 | 2027-02-27 to 2027-04-03 | 11:44:58 |
| C · WebRTC signaling, SRS playback and browser capture | 55–69 | 2027-04-03 to 2027-05-01 | 9:31:12 |
| D · Congestion control, SDP and WHIP/WHEP services | 70–84 | 2027-05-01 to 2027-05-29 | 9:25:37 |

Session 1 resumes the unviewed parts of lessons 66 (FFmpeg 6.0), 122 and 124. FFmpeg 4.2 remains archived. Session 78 (May 22) combines 9:07 of video and a 30-minute playback review in one check-in. Both tracks are scheduled to finish by May 29, ahead of the May 31 target and June 7 platform expiry. The busiest project week totals 22 hours 40 minutes.

**The Edoyun teacher customizes the resume.** The 23 career records follow completion of both tracks. Four project modules use 14 weekday sessions of about 40 minutes from **May 31 to June 17**. Remote Control takes four sessions, Yibo two, Cloud Teaching five and Studio three. The rest-day alternatives of 1, 0.5, 2 and 1.5 days replace weekday sessions. Skill inventories occupy June 5 (audio/video, two hours) and June 12 (tooling and C++17, one hour each). These seven modules organize existing work. Materials can start early once the learning requirements are met.

After all seven modules, an undated **teacher confirmation event** records discussion notes, the teacher's resume version or link and the factual review. Confirmation unlocks **15 interview-preparation sessions of 40 minutes each**. Teacher waiting time and interviews have no fixed calendar deadline. Reversing confirmation restores the prerequisite and keeps later records.

The career page uses the same daily task cards and circular check-ins as the course plan. Search includes required original course titles. Outlines and completion counts link to relevant records. Back/Forward and **Alt+Left/Right** preserve views, week and filter selections and scroll positions. Manual early study remains available alongside dependency-aware default recommendations.

The archive contains 433 video tasks, including 99 retired 0voice sessions and the previous 12 Course Studio video sessions. The 110 previous Course Studio source and implementation cards remain in `legacyReferenceTasks`. New cards link to earlier records by unit through `historicalTaskIds`. The 36 retired Edoyun practice modules remain available for backup compatibility.

`legacyZeroVoiceVideoRanges` maps early split lessons to original source intervals. Newer sessions use exact source seconds. `legacyZeroVoiceVideoGenerations` keeps cancellations and corrected stops scoped to the intervals they cover. Uncovered video tails remain pending, and different course versions never inherit completion. Version 3 backups, previewed restore/Undo and cross-device sync preserve current and archived records, including notes, evidence and timestamps. The backend schema is unchanged.

The raw Edoyun catalogue remains outside the repository in `/root/eDaoYun/`. `week.totalMin` tracks 0voice video minutes. `week.scheduledMinutes` counts scheduled work, including the review in session 78, and excludes the 16 reserve hours.

## Run locally

```bash
npm install
cp .env.example .env
npm start
```

Open:

```text
http://localhost:3000
```

For syntax and browser regression checks:

```bash
npm run check
npx playwright install --with-deps chromium
npm test
```

Schedule checks verify phase boundaries, topic-to-lesson references, video coverage, time budgets, dependencies, and milestone membership. Additional isolated checks cover backup validation, project evidence, sync retries, and SQLite migration. Browser checks use a temporary database and a separate server. Set `BROWSER_EXECUTABLE_PATH` if you want to use an existing Chromium installation.

## Environment

```env
PORT=3000
TRACKER_API_KEY=
DB_PATH=./data/tracker.db
BACKUP_DIR=./data/backups
BACKUP_INTERVAL_MINUTES=360
BACKUP_RETENTION=14
```

- `PORT`: server port
- `TRACKER_API_KEY`: optional sync key for the API
- `DB_PATH`: SQLite file path; keep this file when you redeploy
- `BACKUP_DIR`: directory for local SQLite snapshot backups
- `BACKUP_INTERVAL_MINUTES`: how often the app writes a local backup
- `BACKUP_RETENTION`: how many backup files to keep

## Deploy

1. Install Node.js 22+
2. Upload this project folder to your server
3. Run the deploy script:

```bash
bash scripts/deploy.sh
```

If you want the app and nginx to be configured in one shot, use:

```bash
bash scripts/deploy-nginx.sh
```

By default, this project is exposed at:

```text
/0voice-av-study-tracker/
```

So after deployment you can visit:

```text
http://your-server-ip/0voice-av-study-tracker/
```

This script still supports two nginx exposure modes:

- `EXPOSE_MODE=subdomain`: one host name per service
- `EXPOSE_MODE=path`: one host name with multiple path prefixes

You can override defaults when you run it:

```bash
TRACKER_API_KEY=your-secret \
PORT=3000 \
DATA_ROOT=/var/lib/0voice-av-study-tracker \
bash scripts/deploy.sh
```

If you want to remove an existing sync key:

```bash
CLEAR_TRACKER_API_KEY=1 bash scripts/deploy.sh
```

The script will:

- write `.env`
- install dependencies
- create persistent data and backup directories
- install `pm2` if needed
- start or restart the service with `pm2`

Without the deploy script, the app defaults to `data/tracker.db`.
When you deploy with `scripts/deploy.sh`, it writes the database to `${DATA_ROOT}/tracker.db` and backups to `${DATA_ROOT}/backups` by default.
If an old `data/tracker-state.json` file exists, the server will import it automatically on first start.
The app also creates rolling SQLite backups in `BACKUP_DIR`, keeps the newest snapshots, and writes a startup snapshot when data already exists.

An nginx example config is included at `deploy/nginx.conf.example`.

## One-shot deploy with nginx

If you want the server to be reachable directly on port 80, run:

```bash
bash scripts/deploy-nginx.sh
```

By default the nginx `server_name` is `_`, which works for direct IP access, and the path prefix is fixed to:

```text
/0voice-av-study-tracker/
```

If you already have a domain, pass it in when you run the script:

```bash
DOMAIN=tracker.example.com bash scripts/deploy-nginx.sh
```

If you really want to override the default path, you still can:

```bash
EXPOSE_MODE=path PATH_PREFIX=/tracker bash scripts/deploy-nginx.sh
```

Or use a shared domain plus a custom path:

```bash
DOMAIN=tools.example.com EXPOSE_MODE=path PATH_PREFIX=/tracker bash scripts/deploy-nginx.sh
```

The full deploy script will:

- run `scripts/deploy.sh`
- install nginx if needed
- write an nginx reverse-proxy config
- enable the site and reload nginx

After that, make sure your Alibaba Cloud security group allows `TCP/80`.

### Recommended layouts for multiple services

Different subdomains:

```bash
DOMAIN=tracker.example.com EXPOSE_MODE=subdomain bash scripts/deploy-nginx.sh
DOMAIN=lab.example.com EXPOSE_MODE=subdomain bash scripts/deploy-nginx.sh
```

Different paths on one host:

```bash
DOMAIN=tools.example.com EXPOSE_MODE=path PATH_PREFIX=/tracker bash scripts/deploy-nginx.sh
DOMAIN=tools.example.com EXPOSE_MODE=path PATH_PREFIX=/demo bash scripts/deploy-nginx.sh
```

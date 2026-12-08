# kharbandas.com

source for my portfolio at [kharbandas.com](https://kharbandas.com). it's a next.js app dressed up as a terminal: type `help` and go from there.

## the `ask` command

`ask <question>` (or any question typed into the terminal) goes to `app/api/ask/route.js`. the route sends the bio in `lib/bio.js` plus a set of rules to a free model on openrouter. the bio lives in the repo so the bot updates with the site. update it whenever the site's facts change.

models are free only, tried in order: `nemotron-3.5-super-vl`, `nemotron-3.5-lightning`, `gemma-4-26b`, then `openrouter/free`. a rate-limited model falls through to the next. answers take ~1–2s.

rules default to `DEFAULT_RULES` in `lib/bio.js`. set `ASK_RULES` to keep your own rules out of the repo. `ASK_SYSTEM_PROMPT` is no longer read.

rate limits are in memory, per serverless instance: 4 questions a minute and 25 a day per ip, plus 1000 a day overall before the ai switches off until tomorrow. not exact across instances, good enough for a portfolio.

## running it locally

```
npm install
echo "OPENROUTER_API_KEY=your-key" > .env.local
npm run dev
```

then open http://localhost:3000. everything except `ask` works without a key.

## deploying

hosted on vercel. `OPENROUTER_API_KEY` (and optionally `ASK_RULES`) are set in the vercel project's environment variables, never in the repo.

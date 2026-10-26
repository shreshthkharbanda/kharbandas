# kharbandas.com

source for my portfolio at [kharbandas.com](https://kharbandas.com). it's a next.js app dressed up as a terminal: type `help` and go from there.

## the `ask` command

`ask <question>` (or any question typed into the terminal) goes to `app/api/ask/route.js`, which sends it to openrouter's free models router (`openrouter/free`) along with a receptionist prompt (bio + rules) that lives in the `ASK_SYSTEM_PROMPT` env var, not in this repo. the router picks a free model per request, and the route retries up to 3 times if one errors or comes back empty.

rate limits are in memory, per serverless instance: 4 questions a minute and 25 a day per ip, plus 1000 a day overall before the ai switches off until tomorrow. not exact across instances, good enough for a portfolio.

## running it locally

```
npm install
echo "OPENROUTER_API_KEY=your-key" > .env.local
echo "ASK_SYSTEM_PROMPT=\"your prompt\"" >> .env.local
npm run dev
```

then open http://localhost:3000. everything except `ask` works without those. the prompt is yours to write; `ask` refuses to run if it's missing or under 200 characters.

## deploying

hosted on vercel. `OPENROUTER_API_KEY` and `ASK_SYSTEM_PROMPT` are set in the vercel project's environment variables, never in the repo.

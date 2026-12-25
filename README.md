# InternSetu — Fair Internship Allocation

A matching platform for the PM Internship Scheme: candidates and companies register, an LLM-assisted engine scores every candidate–internship pair, and an admin dashboard monitors how fair the resulting allocation is.

**[Live demo →](https://equitable-internship-hub.vercel.app)**

![InternSetu home page](docs/screenshot.png)

> Student prototype, built for a hackathon. Not affiliated with or endorsed by any government body.

## The matching engine

Each pair gets a score out of 100:

| Component | Weight |
|---|---|
| Skill overlap | 40 |
| Qualification fit | 25 |
| Location alignment | 15 |
| Academic performance | 10 |
| Experience relevance | 10 |

On top of the base score, explicit **fairness boosts** are added — reserved category (+8), family income under ₹3L (+5), rural district (+10) — and reported separately from the base score, so a reviewer can always see how much of a match came from merit and how much from the boost. Nothing is hidden inside a black box.

Gemini scores each pair with reasoning in natural language. **Every AI call has a deterministic fallback**: if the API is down, rate-limited, or returns malformed JSON, the same weighted rubric runs locally in TypeScript and the app keeps working. This is the part I'd point at in a review.

## Features

- Candidate and company registration with eligibility screening against the scheme criteria.
- Resume analysis — skills, experience and education extracted from a PDF or image upload.
- Candidate, company and admin dashboards.
- Fairness monitoring: rural vs urban representation against a 30% target, overall allocation rate, average match score.
- Certificate generation for completed placements.

## Stack

React 18 · TypeScript · Vite · Tailwind + shadcn/ui · Supabase · Google Gemini · Recharts

## Run it

```bash
npm install
cp .env.example .env     # add VITE_GEMINI_API_KEY
npm run dev
```

The app runs without a Gemini key — matching falls back to the rule-based path.

## Known limits

- Candidate and company records are kept in `localStorage`; the Supabase client is wired but persistence isn't moved over yet.
- The fairness rubric is hand-tuned, not learned, and hasn't been tested against a real applicant pool.

## License

[MIT](LICENSE)

# Portfolio Starter

A personal portfolio and resume site built with Next.js. All your details live in `src/content/`, so you can make it yours without touching the code.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSharvin05%2Fportfolio-starter&project-name=my-portfolio&repository-name=my-portfolio)

## The easy way (no coding)

You need free [GitHub](https://github.com) and [Vercel](https://vercel.com) accounts. Vercel's free plan is for personal, non-commercial sites.

1. **Put it online.** Press **Deploy with Vercel** above. Vercel saves your own copy to your GitHub account and puts it online.
2. **Make it yours.** Open your copy on GitHub, go to `src/content/`, open a file and press the pencil. Change only the words between the quotes, then press **Commit changes**. Your site updates by itself. Start with `profile.ts` (your name), `experience.ts` (your jobs) and `work.ts` (your work).
3. **Turn on the contact form.** Get the keys in [step 5](#5-set-up-the-contact-form) below. Add them in your Vercel project under **Settings → Environment Variables**, then redeploy.

Prefer to let AI do it? Ask [Claude Code](https://claude.com/claude-code):

```text
Clone https://github.com/Sharvin05/portfolio-starter and follow the README
```

## Getting started (for developers)

### 1. Requirements

- [Node.js](https://nodejs.org) 20 or newer
- [pnpm](https://pnpm.io) (`npm install -g pnpm`)

### 2. Get your own copy

```bash
git clone https://github.com/Sharvin05/portfolio-starter.git my-portfolio
cd my-portfolio
rm -rf .git
git init
```

This gives you a fresh copy with your own history. You can also press **Use this template** or **Fork** on GitHub instead.

### 3. Install and run

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000. You'll see the site with sample content.

### 4. Add your content

Edit the files in `src/content/`:

| File | What to change |
|---|---|
| `profile.ts` | Name, role, headline, intro, social links, navigation |
| `experience.ts` | Your jobs |
| `skills.ts` | Your skills, grouped by category |
| `education.ts` | Your degree and subjects |
| `channels.ts` | Your YouTube, TikTok or other channels (hidden until you add a link) |
| `contact.ts` | Contact section text and footer line |
| `work.ts` | Your projects, with optional screenshots |
| `interests.ts` | The `/interests` page and its card on the home page |
| `site.ts` | Domain, language, page titles and descriptions |
| `brand.ts` | Your logo (also used for the favicon and app icons) |
| `themes.ts` | Colour themes |
| `ui.ts` | Button labels, menus and messages |

The dev server reloads as you save. Run `pnpm typecheck` to check nothing is missing or misspelled.

### 5. Set up the contact form

Without keys, the form shows an error. To try it locally, put Cloudflare's [test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) in `.env.local`: messages are printed in the terminal instead of emailed. To receive real emails:

1. **Cloudflare Turnstile** (spam protection): in the [Cloudflare dashboard](https://dash.cloudflare.com), open **Turnstile**, add your site, and copy the **site key** and **secret key**.
2. **Resend** (email delivery): sign up at [resend.com](https://resend.com), open **API Keys**, and create a key with **Sending access**. Copy it right away, because it's only shown once.
3. Add these to `.env.local` (and to your host when you deploy):

   | Variable | Value |
   |---|---|
   | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Turnstile site key |
   | `TURNSTILE_SECRET_KEY` | Turnstile secret key |
   | `RESEND_API_KEY` | Resend API key |
   | `CONTACT_FROM_EMAIL` | `Portfolio <onboarding@resend.dev>`, which only delivers to your own Resend account email. To use another inbox, verify your domain in Resend and use a sender on it |
   | `CONTACT_TO_EMAIL` | The inbox that receives messages (never shown on the site). With `onboarding@resend.dev`, this must be your Resend account email |

### 6. Deploy

1. Push your copy to GitHub.
2. Import it on [Vercel](https://vercel.com) (or any host that runs Next.js).
3. Add the environment variables from step 5.
4. Connect your domain, and set the same domain in `src/content/site.ts`.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | Start the dev server |
| `pnpm build` | Build for production |
| `pnpm start` | Run the production build |
| `pnpm typecheck` | Check types, including your content |
| `pnpm test` | Run the unit tests |

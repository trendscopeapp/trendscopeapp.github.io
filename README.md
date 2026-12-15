# Trendscope website

Source of https://trendscopeapp.github.io (GitHub Pages, plain HTML/CSS/JS, no build step).
Downloads come from https://github.com/sigmaultraalpham3n-stack/trendscope/releases.

- `privacy.html`: privacy policy and terms (also the Google OAuth consent screen's privacy link).
- `oauth/google/`: Google sign-in return page ("Connect YouTube Analytics"). It forwards Google's one-time code to the
  `google-oauth` backend function so the consent screen and redirect URI use this verified domain instead of supabase.co.

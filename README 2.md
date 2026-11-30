# Foldline Studio website

React + Vite, plain CSS, Supabase for reviews. Brand name, email and Apex URL live in `src/data.js`.

## Run
    npm install
    cp .env.example .env   # then fill in values
    npm run dev

## 1. Reviews (Supabase)
1. Create a free project at supabase.com.
2. SQL Editor: run `supabase/schema.sql`.
3. Settings > API: copy the Project URL and the `anon` public key into `.env` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`). Never use the `service_role` key.
4. Approve reviews in Table Editor > reviews by ticking `approved`. Only approved rows are public.

## 2. Contact form
Create a free form at formspree.io using jjguerrero108@gmail.com, copy its endpoint URL into `VITE_CONTACT_ENDPOINT`. Until set, the form tells visitors to use the email link instead.

## 3. Deploy (new repo)
    git init && git add . && git commit -m "Initial site"
    # create a NEW empty GitHub repo, then:
    git remote add origin https://github.com/<you>/<new-repo>.git
    git branch -M main && git push -u origin main
In the repo: Settings > Pages > Source: GitHub Actions; Settings > Secrets > Actions: add the three `VITE_*` values.

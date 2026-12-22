CRAZY BOT AI AFFILIATE STUDIO — PART 2
Brand/owner: M4RK1M

PART 2 CONTENTS
- Updated index.html: homepage links now lead to registration/login.
- login.html and register.html: email/password screens.
- auth.js and dashboard.js: Supabase authentication.
- dashboard.html: basic signed-in account page.
- auth.css: matching responsive dark/electric-blue styling.
- supabase-schema.sql: private user profile table and row-level security.
- config.js.example: safe frontend configuration template.

IMPORTANT: THIS PART NEEDS SUPABASE SETUP
The files are not connected until you create a Supabase project and add its project URL and anon/public key. Do not put a service_role key in any website file.

SETUP STEPS
1. Create a Supabase account at https://supabase.com and create a project.
2. In the Supabase project, open Project Settings > API (or API Keys).
3. Copy the Project URL and anon/public key. Do not copy the service_role/secret key.
4. In your website repository, upload all files from this Part 2 package to the repository root. Replace the old index.html, styles.css and app.js with the included versions.
5. Rename config.js.example to config.js in the repository. Open config.js and replace the two placeholder values with your Project URL and anon/public key.
6. In Supabase, open SQL Editor, create a new query, paste the full contents of supabase-schema.sql, and run it.
7. In Supabase Authentication > URL Configuration, set the Site URL to your deployed website URL. Add your deployed website URL plus /dashboard.html to Redirect URLs.
8. In Authentication > Providers, make sure Email is enabled. Keep email confirmation enabled for production.
9. Deploy/redeploy the site. Test registration with an email address you can access, verify the email, then log in.

HOSTING NOTE
If you preview by opening index.html directly as a file, browser module imports and authentication may not work. Use your deployed HTTPS website URL (or a local web server).

SECURITY NOTES
- Supabase anon/public key is intended for browser use when Row Level Security is correctly configured.
- NEVER publish the service_role key.
- The profile table has Row Level Security so signed-in users can only access their own profile row.
- Do not store payment card data in this app.
- Registration/login is implemented, but password reset, admin roles, paid subscriptions, payment gateway, AI provider, and TikTok API integrations are not included yet.
- Test signup and login before announcing the website publicly.

PART 2 IS NOT A COMPLETE SAAS LAUNCH. It is the first authentication foundation.

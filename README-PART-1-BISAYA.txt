CRAZY BOT AI AFFILIATE STUDIO — PART 1: AI SCRIPT BOT

IMPORTANT:
- This package does NOT contain your Gemini API key.
- Keep GEMINI_API_KEY only in Netlify Keys and secrets.
- The function checks the user's Supabase login before calling Gemini.
- This first version generates text scripts only. It does not create, schedule, or publish videos.

FILES IN THIS PACKAGE:
1. dashboard.html — replace the existing root dashboard.html
2. script-studio.html — upload as a new root file
3. script-studio.js — upload as a new root file
4. netlify/functions/generate-script.mjs — create this folder path and upload the file
5. netlify.toml — upload to the repository root

ANDROID / GITHUB UPLOAD:
1. Open your GitHub repository: https://github.com/macmacbagor-hue/Crazy-bot
2. Make sure branch is main.
3. Replace dashboard.html with the one in this ZIP.
4. Add script-studio.html and script-studio.js in the root.
5. Create folders netlify then functions; put generate-script.mjs inside functions.
6. Add netlify.toml in the root.
7. Commit changes to main. Netlify should automatically deploy from GitHub.
8. Wait for the deployment to finish, then open https://crazy-bot-fona.netlify.app/ and log in.
9. Open AI Script Studio from the dashboard and test with a product name and true product details.

DO NOT:
- Do not upload the Gemini API key to GitHub.
- Do not paste the API key into script-studio.js, config.js, or any HTML file.
- Do not share screenshots showing the API key.
- Do not assume every generated product claim is true; check the details before posting.

If Gemini returns an API/model access error, the model availability may differ by Google AI Studio project. The model is set to gemini-3.5-flash-lite in the function. Do not change it blindly; send the exact error text (without any key) for troubleshooting.

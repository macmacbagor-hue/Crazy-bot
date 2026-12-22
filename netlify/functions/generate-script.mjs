
const SUPABASE_URL = "https://jtboakbhmjmimtrgittm.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_nV0oUKx1LsK6vA8kxy2CLA_7MW5CmBC";
const GEMINI_MODEL = "gemini-3.5-flash-lite";

const json = (statusCode, body) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  },
  body: JSON.stringify(body)
});

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: {
        "Access-Control-Allow-Origin": "https://crazy-bot-fona.netlify.app",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
        "Access-Control-Allow-Methods": "POST, OPTIONS"
      },
      body: ""
    };
  }

  if (event.httpMethod !== "POST") return json(405, { error: "Method not allowed." });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return json(500, { error: "Missing GEMINI_API_KEY in Netlify environment variables." });

  const authHeader = event.headers.authorization || event.headers.Authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!token) return json(401, { error: "Please log in again to use the Script Bot." });

  try {
    const verify = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${token}`
      }
    });
    if (!verify.ok) return json(401, { error: "Your session is invalid or expired. Please log in again." });

    let input;
    try { input = JSON.parse(event.body || "{}"); }
    catch { return json(400, { error: "Invalid request body." }); }

    const productName = String(input.productName || "").trim().slice(0, 120);
    const productDetails = String(input.productDetails || "").trim().slice(0, 1600);
    const audience = String(input.audience || "TikTok shoppers").trim().slice(0, 120);
    const language = ["Tagalog", "Cebuano", "English", "Taglish"].includes(input.language) ? input.language : "Tagalog";
    const tone = String(input.tone || "honest and natural").slice(0, 100);
    const duration = ["15 seconds", "30 seconds", "45 seconds", "60 seconds"].includes(input.duration) ? input.duration : "30 seconds";
    const cta = String(input.cta || "Check the product in the Yellow Basket if interested").slice(0, 140);

    if (!productName || !productDetails) {
      return json(400, { error: "Product name and verified product details are required." });
    }

    const prompt = `You are Crazy Bot AI Affiliate Studio's TikTok affiliate script assistant.
Create one original, practical short-form affiliate video script.
Language: ${language}.
Style: ${tone}.
Target audience: ${audience}.
Target duration: ${duration}.
Product name: ${productName}.
Verified product details supplied by the creator: ${productDetails}.
Call to action: ${cta}.

Return these sections with clear headings:
1. THREE HOOK OPTIONS (short opening lines)
2. SELECTED VIDEO SCRIPT (include voice-over lines and suggested visual/cut notes)
3. ON-SCREEN TEXT (short overlays)
4. CAPTION
5. HASHTAGS (5 to 8 relevant tags)
6. CREATOR CHECK (facts that the creator should verify before posting).

Strict truth rules:
- Use only the product facts supplied above. Never invent price, discounts, ingredients, scent notes, quality certifications, results, stock, shipping promises, or product performance.
- Never claim the creator personally used, tested, or recommends it unless the creator explicitly says so in the supplied details.
- Do not guarantee sales, health outcomes, or results.
- Make the content persuasive but honest; avoid fake urgency and deceptive claims.
- If a needed fact is missing, leave it out or mark it for verification.
- Keep wording natural for the selected language and fit the requested duration.`;

    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.8, maxOutputTokens: 1800 }
        })
      }
    );

    const result = await geminiResponse.json().catch(() => ({}));
    if (!geminiResponse.ok) {
      const detail = result?.error?.message || "Gemini API request failed.";
      const safeMessage = geminiResponse.status === 429
        ? "Naabot ang temporary free-tier limit. Hulata gamay ug sulayi pag-usab."
        : geminiResponse.status === 400 || geminiResponse.status === 403 || geminiResponse.status === 404
          ? `Gemini API error: ${detail}`
          : "Gemini service is temporarily unavailable. Please try again.";
      return json(502, { error: safeMessage });
    }

    const script = (result.candidates || [])
      .flatMap(candidate => candidate.content?.parts || [])
      .map(part => part.text || "")
      .join("\n")
      .trim();

    if (!script) return json(502, { error: "Gemini returned an empty response. Please try again." });
    return json(200, { script });
  } catch (error) {
    return json(500, { error: "Unexpected server error. Please try again." });
  }
}

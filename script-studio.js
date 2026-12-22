import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(
  window.CRAZY_BOT_SUPABASE_URL,
  window.CRAZY_BOT_SUPABASE_ANON_KEY
);

const form = document.querySelector("#scriptForm");
const button = document.querySelector("#generateButton");
const message = document.querySelector("#message");
const status = document.querySelector("#status");
const result = document.querySelector("#result");
const output = document.querySelector("#output");
const copyButton = document.querySelector("#copyButton");

function showMessage(text, type = "error") {
  message.textContent = text;
  message.className = `message show ${type}`;
}

const { data: { session }, error: sessionError } = await supabase.auth.getSession();
if (sessionError || !session) {
  window.location.replace("login.html");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!session?.access_token) {
    showMessage("Na-expire imong login. Palihog log in pag-usab.");
    return;
  }

  const payload = {
    productName: document.querySelector("#productName").value.trim(),
    productDetails: document.querySelector("#productDetails").value.trim(),
    audience: document.querySelector("#audience").value.trim(),
    language: document.querySelector("#language").value,
    tone: document.querySelector("#tone").value,
    duration: document.querySelector("#duration").value,
    cta: document.querySelector("#cta").value
  };

  if (!payload.productName || !payload.productDetails) {
    showMessage("Palihog kompletoha ang product name ug verified product details.");
    return;
  }

  button.disabled = true;
  button.textContent = "Generating...";
  status.textContent = "Crazy Bot is preparing your script...";
  message.className = "message";
  result.classList.remove("show");

  try {
    const { data: { session: freshSession } } = await supabase.auth.getSession();
    const response = await fetch("/.netlify/functions/generate-script", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${freshSession.access_token}`
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
    output.textContent = data.script || "No script was returned. Please try again.";
    result.classList.add("show");
    status.textContent = "Script generated. Review all claims before posting.";
  } catch (error) {
    status.textContent = "";
    showMessage(error.message || "Dili nakahimo og script. Sulayi pag-usab.");
  } finally {
    button.disabled = false;
    button.textContent = "✦ Generate affiliate script";
  }
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.textContent);
    copyButton.textContent = "Copied!";
    setTimeout(() => copyButton.textContent = "Copy result", 1600);
  } catch {
    showMessage("Dili available ang copy permission sa browser. Long-press ang script ug pili-a ang Copy.");
  }
});
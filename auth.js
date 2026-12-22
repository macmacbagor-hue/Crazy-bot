import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = window.CRAZY_BOT_SUPABASE_URL;
const supabaseAnonKey = window.CRAZY_BOT_SUPABASE_ANON_KEY;
const form = document.querySelector("#authForm");
const messageBox = document.querySelector("#message");
const submitButton = document.querySelector("#submitButton");
const mode = document.body.dataset.mode;

function showMessage(message, type = "error") {
  messageBox.textContent = message;
  messageBox.className = `message show ${type}`;
}
function configured() {
  return supabaseUrl && supabaseAnonKey &&
    !supabaseUrl.includes("PASTE_") && !supabaseAnonKey.includes("PASTE_");
}
const supabase = configured() ? createClient(supabaseUrl, supabaseAnonKey) : null;

if (!configured()) {
  showMessage("Setup needed: rename config.js.example to config.js and add your Supabase Project URL and anon/public key. See README_PART_2.txt.", "error");
}

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!configured()) return;
  const email = document.querySelector("#email").value.trim();
  const password = document.querySelector("#password").value;
  submitButton.disabled = true;
  submitButton.textContent = mode === "register" ? "Creating account..." : "Signing in...";
  messageBox.className = "message";

  try {
    if (mode === "register") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/dashboard.html` }
      });
      if (error) throw error;
      if (data.session) {
        showMessage("Account created. Opening your workspace...", "success");
        window.location.href = "dashboard.html";
      } else {
        showMessage("Registration received. Check your email and click the verification link before signing in.", "success");
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (data.session) window.location.href = "dashboard.html";
    }
  } catch (error) {
    showMessage(error.message || "Something went wrong. Please try again.");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = mode === "register" ? "Create account" : "Log in";
  }
});

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = window.CRAZY_BOT_SUPABASE_URL;
const supabaseAnonKey = window.CRAZY_BOT_SUPABASE_ANON_KEY;
const form = document.querySelector("#authForm");
const messageBox = document.querySelector("#message");
const submitButton = document.querySelector("#submitButton");
const forgotButton = document.querySelector("#forgotPasswordButton");
const mode = document.body.dataset.mode;

function showMessage(message, type = "error") {
  messageBox.textContent = message;
  messageBox.className = `message show ${type}`;
}

function configured() {
  return Boolean(supabaseUrl && supabaseAnonKey &&
    !supabaseUrl.includes("PASTE_") && !supabaseAnonKey.includes("PASTE_"));
}

const supabase = configured() ? createClient(supabaseUrl, supabaseAnonKey) : null;

if (!configured()) {
  showMessage("Setup needed: check your Supabase URL and publishable/anon key in config.js.", "error");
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
        showMessage("Registration received. Check your email if confirmation is enabled.", "success");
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

forgotButton?.addEventListener("click", async () => {
  if (!configured()) return;
  const email = document.querySelector("#email").value.trim();

  if (!email) {
    showMessage("Ibutang una imong registered email address, dayon pindota ang Forgot password.", "error");
    document.querySelector("#email").focus();
    return;
  }

  forgotButton.disabled = true;
  forgotButton.textContent = "Sending reset link...";
  messageBox.className = "message";

  try {
    const redirectTo = `${window.location.origin}/reset-password.html`;
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) throw error;
    showMessage("Kung registered ang email, magpadala ang Supabase og password reset link. Susiha ang inbox ug spam folder.", "success");
  } catch (error) {
    showMessage(error.message || "Dili naipadala ang reset link. Sulayi pag-usab.");
  } finally {
    forgotButton.disabled = false;
    forgotButton.textContent = "Forgot password?";
  }
});

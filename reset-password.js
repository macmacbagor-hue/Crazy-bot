import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(
  window.CRAZY_BOT_SUPABASE_URL,
  window.CRAZY_BOT_SUPABASE_ANON_KEY
);

const form = document.querySelector("#resetForm");
const messageBox = document.querySelector("#message");
const submitButton = document.querySelector("#resetButton");

function showMessage(message, type = "error") {
  messageBox.textContent = message;
  messageBox.className = `message show ${type}`;
}

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const password = document.querySelector("#newPassword").value;
  const confirmation = document.querySelector("#confirmPassword").value;

  if (password.length < 8) {
    showMessage("Ang password kinahanglan labing menos 8 ka characters.");
    return;
  }
  if (password !== confirmation) {
    showMessage("Dili parehas ang duha ka password. Susiha pag-usab.");
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Saving password...";

  try {
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) throw sessionError;
    if (!sessionData.session) {
      throw new Error("Wala makita ang reset session. Ablihi pag-usab ang pinakabag-ong reset link gikan sa imong email.");
    }

    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;

    showMessage("Na-update na ang password. Ibalik ka sa login page...", "success");
    setTimeout(() => { window.location.href = "login.html"; }, 1800);
  } catch (error) {
    showMessage(error.message || "Dili na-save ang password. Sulayi pag-usab.");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Save new password";
  }
});

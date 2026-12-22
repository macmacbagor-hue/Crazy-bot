import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const url = window.CRAZY_BOT_SUPABASE_URL;
const key = window.CRAZY_BOT_SUPABASE_ANON_KEY;
const welcome = document.querySelector("#welcomeText");
const message = document.querySelector("#message");
const logout = document.querySelector("#logoutButton");
if (!url || !key || url.includes("PASTE_") || key.includes("PASTE_")) {
  welcome.textContent = "Supabase setup is not complete. Follow README_PART_2.txt.";
  logout.hidden = true;
} else {
  const supabase = createClient(url, key);
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    window.location.replace("login.html");
  } else {
    welcome.textContent = `Signed in as ${session.user.email}. Your account is ready.`;
  }
  logout.addEventListener("click", async () => {
    logout.disabled = true;
    const { error } = await supabase.auth.signOut();
    if (error) {
      message.textContent = error.message;
      message.className = "message show error";
      logout.disabled = false;
    } else {
      window.location.href = "index.html";
    }
  });
}

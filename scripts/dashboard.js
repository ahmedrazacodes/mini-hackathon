
const supabaseUrl = "https://xxufycsjbllcsshutsvf.supabase.co";
const supabaseKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh4dWZ5Y3NqYmxsY3NzaHV0c3ZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3NjE1NjQsImV4cCI6MjA3NjMzNzU2NH0.VCH-h4Funu75zXUit6a6l11zFKJX3PKHMdGdWo61LEE";
const client = supabase.createClient(supabaseUrl, supabaseKey);


document.querySelector(".menu-toggle").addEventListener("click", function () {
  document.querySelector(".sidebar").classList.toggle("open");
});

const geminiKey = "AIzaSyC0AaxUzME9O9IqN_r--VXy0EPI2WLvYiQ";
const inputEl = document.querySelector(".message-input");
const buttonEl = document.querySelector(".send-button");
const chatBoxChild = document.querySelector(".message-container");
const chatContainer = document.querySelector(".chat-container")

async function checkAuth() {
  try {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      alert("Auth error: " + error.message);
      console.error(error);
      return;
    }

    if (data.session) {
      console.log("✅ User session:", data.session);
      alert("User logged in!");
    } else {
      alert("⚠️ User not logged in — redirecting...");
      window.location.href = "index.html";
    }
  } catch (err) {
    console.error("Unexpected error:", err);
  }
}

checkAuth();

buttonEl.addEventListener("click", () => {
  const prompt = inputEl.value.trim();
  if (prompt) sendPrompt(prompt);
});

inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const prompt = inputEl.value.trim();
    
    if (prompt) sendPrompt(prompt);
  }
});

async function sendPrompt(idea) {
  // User message show kar do
  chatBoxChild.innerHTML += `
    <div class="chat-box-prompt">
      <p><strong>You:</strong> ${idea}</p>
    </div>
  `;
  inputEl.value = ""; 
  chatContainer.style.display="none"

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
text: `You are a professional startup assistant.

If the user provides a business idea, generate the following details clearly:

1️⃣ **Startup Name** — A creative and catchy name.  
2️⃣ **Tagline** — A short one-line tagline.  
3️⃣ **Pitch** — A one-sentence elevator pitch.  
4️⃣ **Landing Page Content** — Write a short, modern landing page text with these sections:
   - **Hero Section:** (Main headline + short subtext)
   - **About Section:** (2–3 lines describing the product or mission)
   - **Call to Action:** (Encourage users to try or join)

Answer in the same language as the user, unless specified otherwise.

If the user’s message is not a business idea, respond naturally in one short line and end with: "Please share your business idea."

User idea:
${idea}`
                }
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();
    const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response received.";

    // Gemini response ko readable format me show karo
    chatBoxChild.innerHTML += `
      <div class="chat-box-response">
        <pre>${aiText}</pre>
      </div>
    `;
    console.log(aiText)

    chatBoxChild.scrollTop = chatBoxChild.scrollHeight; // auto scroll down

  } catch (error) {
    console.error(error);
    chatBoxChild.innerHTML += `
      <div class="chat-box-response error">
        <p>⚠️ Something went wrong! Please try again.</p>
      </div>
    `;
  }
}

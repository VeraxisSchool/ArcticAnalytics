async function callMistral() {
  const url = "https://api.mistral.ai/v1/chat/completions";

  const payload = {
    model: "mistral-large-latest",
    messages: [
      { role: "user", content: "Hey! Please respond with '&PING'" }
    ]
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer VufhwvWY3Al7VD7M5JRsXuLqydlwBNQS"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    return JSON.stringify(data).includes("&PING")
      ? "Available"
      : "Unavailable";
  } catch (error) {
    console.error(error);
    return "Error";
  }
}

async function callQuillBot() {
  try {
    const response = await fetch(
      "https://quillbot.com/tools/speech-to-text",
      { method: "GET", redirect: "follow" }
    );
    return await response.text();
  } catch (error) {
    console.error(error);
    return "";
  }
}

async function mistralstatus() {
  const statusEl = document.getElementById("statusmistral");

  const start = performance.now();
  const result = await callMistral();
  const ms = Math.round(performance.now() - start);

  statusEl.textContent = `Mistral AI Status: ${result} : ${ms}ms`;
}

async function quillbotstatus() {
  const statusEl = document.getElementById("statusquillbot");

  const start = performance.now();
  const responseText = await callQuillBot();
  const ms = Math.round(performance.now() - start);

  const result = responseText.length < 50 ? "Available" : "Unavailable";

  statusEl.textContent = `Quill AI Status: ${result} : ${ms}ms`;
}

document.addEventListener("DOMContentLoaded", () => {
  mistralstatus();
  quillbotstatus();
});

document.getElementById("settings").setAttribute('onclick', "alert('I was too lazy to program in settings :3')");

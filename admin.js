const chatToggle = document.getElementById("chat-toggle");
const chatbot = document.getElementById("chatbot");
const closeBtn = document.getElementById("close-btn");
const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatBody = document.getElementById("chat-body");

// Open/Close chatbot
chatToggle.onclick = () => chatbot.style.display = "flex";
closeBtn.onclick = () => chatbot.style.display = "none";

// Send message
sendBtn.onclick = () => {
  let msg = userInput.value.trim();
  if (msg === "") return;

  // Show user message
  let userMsg = document.createElement("div");
  userMsg.className = "user-msg";
  userMsg.textContent = msg;
  chatBody.appendChild(userMsg);

  let botReply = "";
  const text = msg.toLowerCase();

  if (text.includes("hi") || text.includes("hello")) {
    botReply = "Hello! How can I help you today?";
  }
  else if (text.includes("fever")) {
    botReply = "For fever, drink plenty of fluids, rest well, and consult a doctor if it continues.";
  }
  else if (text.includes("headache")) {
    botReply = "Headaches may occur due to stress, dehydration, or lack of sleep. Take rest and stay hydrated.";
  }
  else if (text.includes("cold") || text.includes("cough")) {
    botReply = "Warm fluids and adequate rest may help. Seek medical advice if symptoms worsen.";
  }
  else if (text.includes("stomach") || text.includes("pain")) {
    botReply = "Stomach pain can have various causes. If the pain is severe or persistent, consult a doctor.";
  }
  else if (text.includes("thank")) {
    botReply = "You're welcome! Stay healthy.";
  }
  else {
    botReply = "Sorry, I don't have information about that. Please consult a healthcare professional.";
  }

  // Show bot reply
  let botMsg = document.createElement("div");
  botMsg.className = "bot-msg";
  botMsg.textContent = botReply;
  chatBody.appendChild(botMsg);

  // Auto scroll
  chatBody.scrollTop = chatBody.scrollHeight;

  // Clear input
  userInput.value = "";
};

// Send message on Enter key
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendBtn.click();
  }
});
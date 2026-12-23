function sendMessage() {

    let input = document.getElementById("user-input");
    let chatBox = document.getElementById("chat-box");

    let message = input.value.trim();

    if (message === "") {
        alert("Please enter a message!");
        return;
    }

    let userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.innerText = message;

    chatBox.appendChild(userMessage);

    let botMessage = document.createElement("div");
    botMessage.className = "bot-message";

    let text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        botMessage.innerText = "Hello! 👋 How can I help you?";
    }
    else if (text.includes("name")) {
        botMessage.innerText = "I am your AI Smart Chatbot! 🤖";
    }
    else if (text.includes("how are you")) {
        botMessage.innerText = "I am fine! Thank you for asking. 😊";
    }
    else if (text.includes("help")) {
        botMessage.innerText = "Sure! I am here to help you.";
    }
    else if (text.includes("bye")) {
        botMessage.innerText = "Goodbye! Have a nice day! 👋";
    }
    else {
        botMessage.innerText = "Sorry, I don't understand. Please ask another question.";
    }

    chatBox.appendChild(botMessage);

    input.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;
}
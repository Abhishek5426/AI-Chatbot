async function sendMessage() {

    const input = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    const message = input.value.trim();

    if (message === "") {
        return;
    }


    // Display user's message
    const userMessage = document.createElement("div");

    userMessage.className = "message user-message";

    userMessage.innerHTML =
        "<strong>You:</strong> " + message;

    chatBox.appendChild(userMessage);


    // Clear input
    input.value = "";


    // Scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;


    // Show thinking message
    const thinkingMessage = document.createElement("div");

    thinkingMessage.className = "message ai-message";

    thinkingMessage.innerHTML =
        "<strong>AI:</strong> Thinking...";

    chatBox.appendChild(thinkingMessage);


    try {

        // Send message to Flask
        const response = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });


        const data = await response.json();


        // Replace thinking message
        thinkingMessage.innerHTML =
            "<strong>AI:</strong> " + data.response;


    } catch (error) {

        thinkingMessage.innerHTML =
            "<strong>AI:</strong> Something went wrong.";

        console.error(error);

    }


    // Scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;
}
document.getElementById("user-input").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
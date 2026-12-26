
async function askAI() {
    const input = document.getElementById("question");
    const output = document.getElementById("answer");

    const message = input.value.trim();

    if (!message) {
        output.innerText = "Aira ko kuch pucho!";
        return;
    }

    output.innerText = "Aira soch rahi hai...";

    try {
        const response = await fetch(
            "https://YOUR-BACKEND-URL/chat",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: message
                })
            }
        );

        if (!response.ok) {
            throw new Error("AI server error");
        }

        const data = await response.json();

        output.innerText = data.reply;

        if ("speechSynthesis" in window) {
            const speech = new SpeechSynthesisUtterance(
                data.reply
            );

            speech.lang = "hi-IN";

            speechSynthesis.speak(speech);
        }

    } catch (error) {
        output.innerText =
            "AI server abhi connect nahi hai. Backend setup karna hoga.";
    }
}

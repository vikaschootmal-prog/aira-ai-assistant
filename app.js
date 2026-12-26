
const Aira = {
    name: "Aira",

    speak(text) {
        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = "hi-IN";
        speech.rate = 1;
        speech.pitch = 1;
        speechSynthesis.cancel();
        speechSynthesis.speak(speech);
    },

    listen() {
        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Voice recognition ke liye Chrome use karein");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = "hi-IN";
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event) => {
            const text = event.results[0][0].transcript;

            document.getElementById("question").value = text;

            this.ask(text);
        };

        recognition.onerror = () => {
            this.speak("मुझे आपकी आवाज सुनाई नहीं दी");
        };

        recognition.start();
    },

    ask(text) {
        text = text.toLowerCase();

        let answer = "";

        if (text.includes("नमस्ते") ||
            text.includes("हेलो") ||
            text.includes("hello")) {
            answer = "नमस्ते! मैं Aira हूँ। बताइए क्या मदद करूँ?";
        }

        else if (text.includes("तुम्हारा नाम")) {
            answer = "मेरा नाम Aira है।";
        }

        else if (text.includes("समय")) {
            answer = "अभी समय है " +
                new Date().toLocaleTimeString("hi-IN");
        }

        else if (text.includes("तारीख")) {
            answer = "आज की तारीख है " +
                new Date().toLocaleDateString("hi-IN");
        }

        else if (text.includes("कैसे हो")) {
            answer = "मैं अच्छी हूँ! आप कैसे हैं?";
        }

        else {
            answer = "मैं आपकी बात समझ रही हूँ। आगे चलकर मुझे असली AI से जोड़ेंगे।";
        }

        document.getElementById("answer").innerText = answer;

        this.speak(answer);
    }
};

function ask() {
    const text = document.getElementById("question").value;

    if (text.trim() !== "") {
        Aira.ask(text);
    }
}

function speak() {
    Aira.listen();
}

let recognition;
let synth = window.speechSynthesis;
let selectedLanguage = "te-IN";
let userName = "";

function speak(text) {
    let utter = new SpeechSynthesisUtterance(text);
    utter.lang = selectedLanguage;
    synth.speak(utter);
}

function startAssistant() {
    selectedLanguage = document.getElementById("language").value;
    askName();
}

function askName() {
    speak("నమస్కారం! దయచేసి మీ పేరు చెప్పండి");
    startListening((name) => {
        userName = name;
        document.getElementById("welcome").innerText =
            `స్వాగతం ${userName}!`;
        speak(`స్వాగతం ${userName}`);
    });
}

function startListening(callback) {
    recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = selectedLanguage;
    recognition.start();

    recognition.onresult = function (event) {
        let text = event.results[0][0].transcript;
        callback(text);
    };
}

function callContact() {
    speak("ఎవరికి కాల్ చేయాలో చెప్పండి");
    startListening((name) => {
        speak(`${name} కి కాల్ చేస్తున్నాము`);
        document.getElementById("output").innerText =
            `${name} కి కాల్ (డెమో మాత్రమే)`;
    });
}

function saveContact() {
    speak("ఎవరిని సేవ్ చేయాలో పేరు చెప్పండి");
    startListening((name) => {
        speak("ఫోన్ నంబర్ టైప్ చేయండి");
        let number = prompt("ఫోన్ నంబర్ ఇవ్వండి");
        speak(`${name} కాంటాక్ట్ సేవ్ అయ్యింది`);
        document.getElementById("output").innerText =
            `${name} - ${number} సేవ్ అయ్యింది (డెమో)`;
    });
}
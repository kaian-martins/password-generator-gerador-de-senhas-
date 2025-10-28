const passwordEl = document.getElementById("password");
const copyBtn = document.getElementById("copy");
const lengthEl = document.getElementById("length");
const lengthValue = document.getElementById("length-value");

const lowercaseEl = document.getElementById("lowercase");
const uppercaseEl = document.getElementById("uppercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");

const generateBtn = document.getElementById("generate");
const themeToggleBtn = document.getElementById("theme-toggle");

//conjunto de caracteres

const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+{}[]<>?";

// atualizar valor do comprimento

lengthEl.addEventListener("input", () => {
    lengthValue.textContent = lengthEl.value;
});

// funçao para gerar codigo 

function generatePassword() {
    let chars = "";
    if (lowercaseEl.checked) chars += lowercaseChars;
    if (uppercaseEl.checked) chars += uppercaseChars;
    if (numbersEl.checked) chars += numberChars;
    if (symbolsEl.checked) chars += symbolChars;

    const length = lengthEl.value;
    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    passwordEl.value = password;
}

//gerar senha 
generateBtn.addEventListener("click", generatePassword);

//funçao para copiar texto 

copyBtn.addEventListener("click", () => {
    if (!passwordEl.value) return;

    navigator.clipboard.writeText(passwordEl.value);
    copyBtn.textContent = "Copiado! ✅";

    setTimeout(() => {
        copyBtn.textContent = "Copiar";
    }, 1500);
});

//temas 


themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeToggleBtn.textContent = "🌙";
        localStorage.setItem("theme", "light");
    } else {
        themeToggleBtn.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    }
});
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light");
    themeToggleBtn.textContent = "🌙";
} else {
    themeToggleBtn.textContent = "☀️";
}

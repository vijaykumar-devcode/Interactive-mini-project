const passwordEl = document.getElementById("password");
const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");
const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const strengthIndicator = document.getElementById("strengthIndicator");

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});

function generatePassword() {
  const length = lengthSlider.value;
  const upper = uppercaseEl.checked;
  const lower = lowercaseEl.checked;
  const number = numbersEl.checked;
  const symbol = symbolsEl.checked;

  const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowerChars = "abcdefghijklmnopqrstuvwxyz";
  const numberChars = "0123456789";
  const symbolChars = "!@#$%^&*()_+{}[]<>?/";

  let allowedChars = "";
  if (upper) allowedChars += upperChars;
  if (lower) allowedChars += lowerChars;
  if (number) allowedChars += numberChars;
  if (symbol) allowedChars += symbolChars;

  if (allowedChars === "") {
    alert("Select at least one option!");
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += allowedChars.charAt(
      Math.floor(Math.random() * allowedChars.length)
    );
  }

  passwordEl.value = password;
  checkStrength(password);
}

function checkStrength(password) {
  let strength = 0;

  if (password.length >= 12) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  if (strength <= 2) {
    strengthIndicator.style.background = "var(--danger)";
  } else if (strength === 3) {
    strengthIndicator.style.background = "var(--warning)";
  } else {
    strengthIndicator.style.background = "var(--success)";
  }
}

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(passwordEl.value);
  copyBtn.textContent = "Copied!";
  setTimeout(() => {
    copyBtn.textContent = "Copy";
  }, 1500);
});

const form = document.querySelector("#addition-form");
const firstNumberInput = document.querySelector("#first-number");
const secondNumberInput = document.querySelector("#second-number");
const result = document.querySelector("#result");
const message = document.querySelector("#calculation-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const firstValue = firstNumberInput.value.trim();
  const secondValue = secondNumberInput.value.trim();

  if (firstValue === "" || secondValue === "") {
    showError("Enter both numbers to calculate a sum.");
    (firstValue === "" ? firstNumberInput : secondNumberInput).focus();
    return;
  }

  const firstNumber = Number(firstValue);
  const secondNumber = Number(secondValue);

  if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
    showError("Please enter valid, finite numbers.");
    return;
  }

  const sum = firstNumber + secondNumber;

  if (!Number.isFinite(sum)) {
    showError("That sum is too large to display.");
    return;
  }

  result.textContent = new Intl.NumberFormat(undefined, {
    maximumSignificantDigits: 15,
  }).format(sum);
  message.textContent = "Your sum is ready.";
  message.dataset.state = "success";
});

function showError(text) {
  result.textContent = "—";
  message.textContent = text;
  message.dataset.state = "error";
}

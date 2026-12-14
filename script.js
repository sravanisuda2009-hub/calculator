function calculate(operation) {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const resultBox = document.getElementById("result");

  resultBox.classList.remove("error");

  // Validate input
  if (isNaN(num1) || isNaN(num2)) {
    resultBox.textContent = "Please enter both numbers";
    resultBox.classList.add("error");
    return;
  }

  let result;

  switch (operation) {
    case "add":
      result = num1 + num2;
      break;
    case "subtract":
      result = num1 - num2;
      break;
    case "multiply":
      result = num1 * num2;
      break;
    case "divide":
      if (num2 === 0) {
        resultBox.textContent = "Cannot divide by zero";
        resultBox.classList.add("error");
        return;
      }
      result = num1 / num2;
      break;
  }

  // Trim floating-point noise like 0.1 + 0.2
  result = parseFloat(result.toFixed(10));
  resultBox.textContent = "Result: " + result;
}

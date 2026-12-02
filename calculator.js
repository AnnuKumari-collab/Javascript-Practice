function calculator(a, b, op) {
    if (isNaN(a) || isNaN(b)) {
       return "Please enter valid numbers";
   }
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      if (b === 0) return "Cannot divide by zero";
      return a / b;
    case "%":
      if (b === 0) return "Cannot divide by zero";
      return a % b;
    case "**":
      return a ** b;
    default:
      return "Invalid operator";
  }
}

while (true) {
  const input = prompt("Enter operator (+, -, *, /, %) or q to quit: ");

  if (input === "q") {
    console.log("Goodbye!");
    break;
  }

  const a = Number(prompt("Enter first number: "));
  const b = Number(prompt("Enter second number: "));

  console.log(`Result: ${calculator(a, b, input)}`);
}
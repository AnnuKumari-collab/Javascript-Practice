function calculator(a, b, op) {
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
    default:
      return "Invalid operator";
  }
}

const a = Number(prompt("Enter first number: "));
const b = Number(prompt("Enter second number: "));
const op = prompt("Enter operator (+, -, *, /, %): ");

console.log(`Result: ${calculator(a, b, op)}`);
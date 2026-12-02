function fibonacci(n) {
   let a = 0;
  let b = 1;
  let output = "";

  for (let i = 1; i <= n; i++) {
    output += a + " ";
    const next = a + b;
    a = b;
    b = next;
  }

  console.log(output);
}

let n = Number(prompt("Enter a number : "));
if (n < 0) {
  console.log("Input should be a non-negative integer.");   }
else {
  console.log("Fibonacci of " + n + " is " + fibonacci(n));
}
function isperfect(n) {
  if (n <= 1) return false; 
  let sum = 1;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      sum += i;
      if (i * i !== n) {
        sum += n / i;
      }
    }
  }
  return sum === n;
}
let n = Number(prompt("Enter a number to check if it is perfect: "));
if (isperfect(n)) {
  console.log(n + " is a perfect number.");
}
else {
  console.log(n + " is not a perfect number.");
}
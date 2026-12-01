function countDigits(n) {
  if (n === 0) return 1;

  let count = 0;
  let digit = Math.abs(n);

  while (digit > 0) {
    digit = Math.floor(digit / 10);
    count++;
  }
  return count;
}

function power(base, exp) {
  let result = 1;
  for (let i = 1; i <= exp; i++) {
    result *= base;
  }
  return result;
}

function isArmstrong(n) {
  if (n < 0) return false;

  const count = countDigits(n);
  let sum = 0;
  let temp = n;

  while (temp > 0) {
    const lastDigit = temp % 10;
    sum += power(lastDigit, count);
    temp = Math.floor(temp / 10);
  }

  return sum === n;
}

let n = Number(prompt("Enter a number : "));
if (isArmstrong(n)) {
  console.log(n + " is an Armstrong number.");
}   


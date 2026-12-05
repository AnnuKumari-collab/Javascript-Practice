function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
}

function isStrong(n) {
  if (n <= 0) {
    return false;
  }

  let sum = 0;
  let remaining = n;

  while (remaining > 0) {
    sum += factorial(remaining % 10);
    remaining = Math.floor(remaining / 10);
  }

  return sum === n;
}

const n = Number(prompt("Enter a number: "));

if (isStrong(n)) {
  console.log(`${n} is a strong number.`);
} else {
  console.log(`${n} is not a strong number.`);
}
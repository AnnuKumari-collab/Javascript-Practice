function countDigits(n) {
  if (n === 0) {
    return 1;
  }

  let count = 0;
  let digit = Math.abs(n);   // handles negative numbers too

  while (digit > 0) {
    digit = Math.floor(digit / 10);
    count++;
  }

  return count;
}

let n = Number(prompt("Enter a number"));
let digitCount = sumOfDigits(n);
console.log("The sum of digits in " + n + " is: " + digitCount); 
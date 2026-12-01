function sumOfDigits(n) {
  let sum = 0;
let digit = Math.abs(n);  
    while (digit > 0) {
        sum += digit % 10;
        digit = Math.floor(digit / 10);
        
    }

  return sum;
}
let n = Number(prompt("Enter a number"));
let digitCount = sumOfDigits(n);
console.log("The sum of digits in " + n + " is: " + digitCount); 


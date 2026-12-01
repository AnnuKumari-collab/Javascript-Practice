function reverseNumber(n) {
  let digit = n;
  let reversed = 0;

  while (digit > 0) {
    reversed = reversed * 10 + (digit % 10);
    digit = Math.floor(digit / 10);
  }

  return reversed;
}

function isPalindrome(n) {
  if (n < 0) {
    return false;
  }
  return n === reverseNumber(n);
}

const n = Number(prompt("Enter a number: "));

if (isPalindrome(n)) {
  console.log(`${n} is a palindrome number.`);
} else {
  console.log(`${n} is not a palindrome number.`);
}
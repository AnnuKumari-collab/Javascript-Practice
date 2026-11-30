function power(base, exp) {
  let result = 1;

  for (let i = 1; i <= exp; i++) {
    result *= base;
  }

  return result;
}

console.log(power(2, 5));   // 32
console.log(power(5, 0));   // 1
console.log(power(3, 3));   // 27
console.log(power(7, 1));   // 7
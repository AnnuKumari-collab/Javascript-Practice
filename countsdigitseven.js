function counts_digit_even(n) {
    if (n === 0) {
        return 1; // 0 is an even digit
    }
    let count = 0;
    let final = Math.abs(n);
    while (final > 0) {
        let digit = final % 10;
        if (digit % 2 === 0) {
            count++;
        }   
        final = Math.floor(final / 10);
    }
    return count;
}
let n = Number(prompt("Enter number: "));
let result = counts_digit_even(n);
console.log(`The number of even digits in ${n} is: ${result}.`);
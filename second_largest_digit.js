function secondLargestDigit(num) {
    let largest = -1;
    let secondLargest = -1;
    let final = Math.abs(num);
    while (final > 0) {
        let digit = final % 10;
        if (digit > largest) {
            secondLargest = largest;
            largest = digit;
        } else if (digit > secondLargest && digit < largest) {
            secondLargest = digit;
        }
        final = Math.floor(final / 10);
    }
    return secondLargest;
}
let n = Number(prompt("Enter number: "));
let result = secondLargestDigit(n);
console.log(`The second largest digit in ${n} is: ${result}.`);
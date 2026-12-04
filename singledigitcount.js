function singleDigitCount(n,d) {
     if (n === 0) {
    return d === 0 ? 1 : 0;
    }
    let count = 0;
    let final = Math.abs(n);
    while (final > 0) {
        let digit = final % 10;
        if(d==digit){
            count++;    
        }
        final = Math.floor(final / 10);
    }
    return count;
}
let n = Number(prompt("Enter number: "));
let d = Number(prompt("Enter digit to count: "));
let result = singleDigitCount(n,d);
console.log(`The digit ${d} appears ${result} times in the number ${n}.`);
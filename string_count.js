function compress(str) {
    let result = "";
    let count = 1;

    for (let i = 1; i <= str.length; i++) {
        if (str[i] === str[i - 1]) {
            count++;
        } else {
            result += str[i - 1] + count;
            count = 1;
        }
    }

    return result.length < str.length ? result : str;
}

console.log(compress("aaabbc")); // a3b2c1
console.log(compress("aabbcc")); // aabbcc
console.log(compress("abcd"));   // abcd
console.log(compress("aaabbb")); // a3b3
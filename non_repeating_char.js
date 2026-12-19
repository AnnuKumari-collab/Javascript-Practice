function firstUnique(str) {
    for (let i = 0; i < str.length; i++) {
        let count = 0;

        for (let j = 0; j < str.length; j++) {
            if (str[i] === str[j]) {
                count++;
            }
        }

        if (count === 1) {
            return str[i];
        }
    }

    return null;
}

console.log(firstUnique("aabbcdd"));    // "c"
console.log(firstUnique("aabbcc"));     // null
console.log(firstUnique("javascript")); // "j"
console.log(firstUnique("aabbcdde"));   // "c"
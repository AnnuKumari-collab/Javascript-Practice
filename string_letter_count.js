function charCount(str) {
    const result = {};

    for (const char of str) {
        if (result[char]) {
            result[char] = result[char] + 1;   
        } else {
            result[char] = 1;                  
        }
    }

    return result;
}

console.log(charCount("hello"));
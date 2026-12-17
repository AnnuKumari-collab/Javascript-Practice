const string = "I love coding in JavaScript".split(" ");
const word = "JavaScript";
for (let i = 0; i < string.length; i++) {
    if (string[i] === word) {
        console.log(`The word "${word}" is found at index ${i}.`);
        break;
    }
}

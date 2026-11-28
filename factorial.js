let n = prompt(Number("Enter a number"));
let count = 1;
for(let i =1; i<=n; i++){
    count = count * i;
}
console.log("The factorial of " + n + " is: " + count);

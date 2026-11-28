let n = prompt(Number("Enter a number"));
let count = 0;
for(let i =1; i<=n; i++){
    if(i%2==0){
        count++;
    }
}
console.log("The number of even numbers between 1 and " + n + " is: " + count);
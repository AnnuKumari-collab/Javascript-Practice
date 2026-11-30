function isprime(num) {
    if(num <= 1) {
        return false;
    }
    for(let i=2; i<=Math.sqrt(num); i++) {
        if(num % i === 0) {
            return false;
        }
    }
    return true;
}
let num = Number(prompt("Enter a number to check if it is prime: "));
if(isprime(num)) {
    console.log(num + " is a prime number.");
}
else {
    console.log(num + " is not a prime number.");
}
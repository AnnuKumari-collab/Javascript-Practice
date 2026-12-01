function ispalindrome(n){
    let digit =Math.abs(n) ;
    let reversed = 0;
    while(digit > 0){
        let remainder = digit % 10;
        reversed = (reversed * 10) + remainder;
        digit = Math.floor(digit / 10);
    }    
  return n < 0 ? -reversed : reversed;      
}
let n = Number(prompt("Enter a number to reverse: "));
if(n==ispalindrome(n)){
console.log("Palindrome number" + ispalindrome(n));
}
else{
console.log("Not a Palindrome number" + n);
}


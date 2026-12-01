function gcd(a,b){
     a = Math.abs(a);
  b = Math.abs(b);

  if (a === 0) return b;   
  if (b === 0) return a;
    let result = 1;
    for(let i = 1; i<=Math.min(a,b); i++){
        if(a % i === 0 && b % i === 0){
           
                result = i;
            
        }
    }
    return result;
}
let a  = Number(prompt("Enter first number  : "));
let b = Number(prompt("Enter second number: "));
console.log("The greatest common divisor of both numbers is : "+gcd(a,b));
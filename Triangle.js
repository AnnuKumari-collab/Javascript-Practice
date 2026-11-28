let a = Number(prompt("Enter 1st number"));
let b = Number(prompt("Enter 2nd number"));
let c = Number(prompt("Enter 3rd number"));
if(a+b>c || a+c>b || b+c>a){
    if(a==b && a==c){
        console.log("This triangle is Equilateral triangle");
    }
    else if(a==b||a==c||b==c){
        console.log("This triangle is isosceles");
    }
    else if(a!=b && b!=c && a!=c){
        console.log("This triangle is scalene");
    }
}
else{
    console.log("This is not triangle");
}
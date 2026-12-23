const a = ["apple","banana","mango"];
const upper = a.map((char)=>char.toUpperCase());
console.log(upper);

const len = a.map((l)=>l.length);
console.log(len);

const  data =[{name: "Pen", price: 2}, {name: "Book", price: 15}];
for(const key of data){
console.log(key)
}

const arr = ["a","b","c","a","a"];
const arr1 = arr.filter((x)=>x=="a");
console.log(arr1);
console.log("total a in this array: "+arr1.length);

const numbers = [1, 4, 9, 16];
const doubled = numbers.map((x) => x * 2);

console.log(doubled);  // [2, 8, 18, 32]
console.log(numbers); 

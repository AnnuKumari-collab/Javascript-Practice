const arr = [10,20,30,40];
const sum = arr.reduce((past,curr)=>past+curr);
console.log(sum);
const arr1 = [5,12,8,30,44];
const bigger = arr1.filter((x)=>x>10);
console.log(bigger);
const arr2 = [1,2,3,4];
const double = arr2.map((x)=>x*10);
console.log(double);
console.log(arr[1]);
const arr3 = [1, 2, 3];
const newArr = [...arr, 4];
console.log(newArr); // [1, 2, 3, 4]
console.log(arr);    // [1, 2, 3]  ← original safe
const arr4 = [1,2,3,4,5,6,7,8,9,12,11,23,34];
const newarr1 = arr4.filter((x)=>x%2!=0);
console.log(newarr1);
const fruits = ["apple","kiwi","banana","fig"];
const newarr2 = fruits.filter((x)=>x.length>4);
console.log(newarr2);
const products = [
    {name: "Pen", price: 2},
    {name: "Book", price: 15},
    {name: "Bag", price: 40}
];

const expensive = products.filter((item) => item.price > 10);
console.log(expensive);
// [{name: "Book", price: 15}, {name: "Bag", price: 40}]

const num = [2,4,6];
const str = num.map((x)=>x="x");
console.log(str);
//used foreach loop

const a = [1,2,3];
a.forEach((a)=>{
    console.log(a);
});
const colors = ["red", "green", "blue"];

colors.forEach((color, index) => {
    console.log(`${index}: ${color}`);
});
// 0: red
// 1: green
// 2: blue

// use map function
const numbers = [1, 4, 9, 16];
const doubled = numbers.map((x) => x * 2);

console.log(doubled);  // [2, 8, 18, 32]
console.log(numbers);  // [1, 4, 9, 16] — original untouched


// use filter method

const ages = [32, 33, 16, 40];
const adults = ages.filter((age) => age >= 18);

console.log(adults); // [32, 33, 40]
console.log(ages);   // [32, 33, 16, 40] — original untouched

//using reduce method
const numb = [1, 2, 3, 4];
const sum = numb.reduce((acc, current) => acc + current, 0);

console.log(sum); // 10


//using array from
console.log(Array.from("foo")); // ["f", "o", "o"]

//using for of
const fruits = ["apple", "banana", "cherry"];

for (const fruit of fruits) {
    console.log(fruit);
}
// apple
// banana
// cherry

//used for in loop
const person = { name: "Aarav", age: 22, city: "Pune" };

for (const key in person) {
    console.log(key, "=", person[key]);
}
// name = Aarav
// age = 22
// city = Pune


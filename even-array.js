const array =[1,2,3,4,5,6,7,8];
const even_array = array.filter((num)=>num%2==0);
console.log(even_array);


const numbers = [1, 4, 9, 16];
const doubled = numbers.map((x) => x * 2);

console.log(doubled);  // [2, 8, 18, 32]
console.log(numbers); 

const numb = [1, 2, 3, 4];
const sum = numb.reduce((acc, current) => acc + current, 0);

console.log(sum); // 10


//find largest number
const a = [3,4,5,6,2,7,23,4,5,6,7];
let max = a[0];
for(let i = 0; i<a.length; i++){
    if(a[i]>=max){
        max = a[i];
    }
}
console.log("maximum element" +max);

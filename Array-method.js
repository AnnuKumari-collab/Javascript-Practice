// create an array
let arr = [1,2,3,4,5,6,7,8];
// accecesing and modifying
console.log(arr[0]+","+arr[3]);
arr[0] = 5;
console.log(arr);
// finding the length
console.log(arr.length);
// to string method
console.log(arrtoString());
// to join method
arr.join("-");
// pop method 
console.log(arr.pop());
// push method
console.log(arr.push(12));
// shift method
console.log(arr.shift());
// unshift method
console.log(arr.unshift(13));
// delete method
console.log(delete arr[1]);
// concat method
arr1 = [0,9,8,7,6,5]
console.log(arr.concat(arr1));
// sort method
console.log(arr.sort());
// splice method 
console.log(arr.splice(4,1,56,78));
// slice method
console.log(arr.slice(2,3));
// reverse method
console.log(arr.reverse());


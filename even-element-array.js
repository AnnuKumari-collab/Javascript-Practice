let arr = [2,3,4,5,6,7,8];
let evenArr = [];
for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
        evenArr.push(arr[i]);
    }
}
confirm("The even elements in the array are: " + evenArr.join(", "));
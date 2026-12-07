let arr = [2,3,4,5,6,7,8];
let reverseArr = [];
for (let i = arr.length - 1; i >= 0; i--) {
    reverseArr.push(arr[i]);
}
confirm("The reversed array is: " + reverseArr.join(", "));
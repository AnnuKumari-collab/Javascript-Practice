let arr = [2, 3, 4, 5, 6, 7, 8];
let secondLargest = -Infinity;
let largest = -Infinity;    
for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
        secondLargest = largest;
        largest = arr[i];
    } else if (arr[i] > secondLargest && arr[i] !== largest) {
        secondLargest = arr[i];
    }
}
confirm("The second largest element is: " + secondLargest);
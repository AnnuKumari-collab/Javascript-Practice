// create an array
const arr = [1, 2, 3, 4, 5, 6, 7, 8];

// accessing and modifying
console.log(arr[0] + "," + arr[3]); // "1,4"
arr[0] = 5;
console.log(arr);                    // [5, 2, 3, 4, 5, 6, 7, 8]

// finding the length
console.log(arr.length);             // 8

// to string method
console.log(arr.toString());         // "5,2,3,4,5,6,7,8"

// join method
console.log(arr.join("-"));          // "5-2-3-4-5-6-7-8"

// pop method (removes and returns the last item)
console.log(arr.pop());              // 8
console.log(arr);                    // [5, 2, 3, 4, 5, 6, 7]

// push method (returns the new length)
arr.push(12);
console.log(arr);                    // [5, 2, 3, 4, 5, 6, 7, 12]

// shift method (removes and returns the first item)
console.log(arr.shift());            // 5
console.log(arr);                    // [2, 3, 4, 5, 6, 7, 12]

// unshift method (returns the new length)
arr.unshift(13);
console.log(arr);                    // [13, 2, 3, 4, 5, 6, 7, 12]

// removing an element properly with splice (delete leaves a hole, so avoid it)
arr.splice(1, 1);
console.log(arr);                    // [13, 3, 4, 5, 6, 7, 12]

// concat method
const arr1 = [0, 9, 8, 7, 6, 5];
console.log(arr.concat(arr1));       // [13, 3, 4, 5, 6, 7, 12, 0, 9, 8, 7, 6, 5]

// sort method (numeric comparator so 12 doesn't sort before 3)
console.log(arr.sort((a, b) => a - b)); // [3, 4, 5, 6, 7, 12, 13]

// splice method (returns the removed elements)
console.log(arr.splice(4, 1, 56, 78)); // [7]
console.log(arr);                       // [3, 4, 5, 6, 56, 78, 12, 13]

// slice method (returns a copy, original untouched)
console.log(arr.slice(2, 3));        // [5]

// reverse method
console.log(arr.reverse());          // [13, 12, 78, 56, 6, 5, 4, 3]
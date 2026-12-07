let arr = [2,3,4,5,6,7,8];
let search_element = 5;
let found = false;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] === search_element) {
        found = true;
        break;
    }
}
if (found) {
    confirm("The element " + search_element + " is found in the array.");
}   
else {
    confirm("The element " + search_element + " is not found in the array.");
}
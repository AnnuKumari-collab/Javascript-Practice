let arr = [1,2,3,2,1];
let isPalindrome = true;
for (let i = 0; i < arr.length / 2; i++) {
    if (arr[i] !== arr[arr.length - 1 - i]) {
        isPalindrome = false;
        break;
    }   
}
if (isPalindrome) {
    confirm("The array is a palindrome.");
} else {
    confirm("The array is not a palindrome.");
}

function isPalindrome(arr) {
    let isPal = true;
    for (let i = 0; i < arr.length / 2; i++) {
        if (arr[i] !== arr[arr.length - 1 - i]) {
            isPal = false;
            break;
        }
    }
    console.log(isPal ? "Palindrome" : "Not a Palindrome");
}

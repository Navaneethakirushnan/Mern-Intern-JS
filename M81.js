function checkPalindrome(str) {
    const reverse = str.split("").reverse().join("");

    console.log("Original:", str);
    console.log("Reversed:", reverse);

    if (str === reverse) {
        console.log("It is a Palindrome");
    } else {
        console.log("It is not a Palindrome");
    }
}

checkPalindrome("madam");
checkPalindrome("hello");
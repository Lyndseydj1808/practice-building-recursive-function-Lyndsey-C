function reverseString(string) {
    if(string.length <= 1){   //base case
        return string;
    }

    return string.charAt(string.length - 1) + reverseString(string.slice(0, string.length - 1));//recursive case
}

console.log(reverseString("hello"));//output "olleh"
console.log(reverseString("recursion"));//output "noisrucer"
console.log(reverseString("a"));//output "a"
console.log(reverseString(""));//output ""
console.log(reverseString("This was fun!"));//output "!nuf saw suhT"
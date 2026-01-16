function countVowels(str) {
    let Vowels = "aeiouAEIOU";
    let count = 0;
    for (let char of str) {
        if(Vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

console.log(countVowels("programming"));

// console.log(countVowels("Programming Hero With JavaScript"));
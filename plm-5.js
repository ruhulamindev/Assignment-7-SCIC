function removeDuplicate(arr){
    let unique = [];
    for (let num of arr) {
        if (!unique.includes(num)) {
            unique.push(num);
        }
    }
    return unique;
}
console.log(removeDuplicate([1,2,2,3,4,4]));

// console.log(removeDuplicate([1,2,2,3,4,4,6,7,7,8,9,9]));
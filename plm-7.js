function findEvenNumbers(arr){
    let even = [];
    for (let num of arr) {
        if(num % 2 === 0 ) even.push(num);
    }
    return even;
}
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));

// console.log(findEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
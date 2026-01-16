function findMax(arr){
    let max = arr[0];
    for (let num of arr){
        if (num > max ) max = num;
    }
    return max;
}
console.log(findMax([5,1,9,3]));

// console.log(findMax([5,1,9,3,50,7,33]));
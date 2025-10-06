const rangeOdd = (start, end) => {
    let myArray = [];

    if (start % 2 === 0) {
        console.log("Вы ввели чётное число, поэтому начинаем со следующего нечётного.");
        start += 1;
    }

    for (let i = start; i <= end; i += 2){
        myArray.push(i);
    }
    return myArray;
};   

console.log(rangeOdd(15, 30));
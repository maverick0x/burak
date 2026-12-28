/* Project Standards:
    - Logging standards
    - Naming standards
        function, method, variable => CAMEL
        class => PASCAL
        folder => KEBAB
        css => SNAKE
    - Error handling
*/

/*
    Traditional Api
    Rest Api
    GraphQL Api
*/


// Masalani izohi
// TASK O: 

// Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
// Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

// MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

// Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
// Qolganlari nested bo'lib yoki type'lari number emas.


// masalani yechimi:

function calculateSumOfNumbers (arr: any[]) {
    let total = 0;
    arr.forEach((ele) => {
        if(typeof ele === "number") {
            total += ele;
        }
    })
    return total;
}

console.log(calculateSumOfNumbers([10, "10", {son: 10}, true, 35]));
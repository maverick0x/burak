// Masalani izohi
// TASK N: 

// // Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.


// masalani yechimi:
function palindromCheck(string: string) {
    const reversed = string.split("").reverse().join("");
    if(string === reversed) {
        return true;
    }
    return false;
}

console.log(palindromCheck("mom"));
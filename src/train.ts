function palindromCheck(string: string) {
    const reversed = string.split("").reverse().join("");
    if(string === reversed) {
        return true;
    }
    return false;
}

console.log(palindromCheck("mom"));
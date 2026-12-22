function reverseSentence(string) {
    const arr = string.split(" ");
    return arr.map(ele => {
        const result = [];
        for (let i = ele.length - 1; i >= 0; i--) {
            result.push(ele[i])
        }
        return result.join("")
    }).join(" ")
}

console.log(reverseSentence("we like coding!"))
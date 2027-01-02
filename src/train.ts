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

/*
    Traditional FD => BSSR (Admin) => EJS
    Modern FD => SPA (User) => REACT
*/  


// Masalani izohi
// TASK P:

// Parametr sifatida yagona object qabul qiladigan function yozing.
// Qabul qilingan objectni nested array sifatida convert qilib qaytarsin


// masalani yechimi:

function objectToArray(object: object): any[] {
    const array: any[] = [];
    for (const [key, value] of Object.entries(object)) {
        array.push([key, value]);
    }
    return array
}

console.log(objectToArray({ a: 10, b: 20 }));
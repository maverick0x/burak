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
// TASK Q:

// Shunday function yozing, u 2 ta parametrga ega bo'lib
// birinchisi object, ikkinchisi string bo'lsin.
// Agar qabul qilinayotgan ikkinchi string, objectning
// biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

// MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
// Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda

// masalani yechimi:

function hasProperty(object: object, string: string) {
    return Object.keys(object).includes(string);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model"));
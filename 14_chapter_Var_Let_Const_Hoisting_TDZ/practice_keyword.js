var a = 10;
console.log(a); // 10
function printHello() {
    console.log("Hello TheTestingAcademy");
    var a = 20;
    console.log(a);
    if (true) {
        var a = 30;
        console.log(a);
    }
    console.log(a);
}

printHello();


console.log(" Learning let using Arrow Function");
let c =10;
console.log(c);

(() => {
    let c =20;
    console.log(c);
    if(true){
        let c = 30;
        console.log(c);
    }
    console.log(c);
})();

console.log(" Learning let using Anonymous Function");
let d =10;
console.log(d);

(function() {
    let d =20;
    console.log(d);
    if(true){
        let d = 30;
        console.log(d);
    }
    console.log(d);
})();

console.log(" Learning let using Function as Expression");
const e =10;
console.log(e);

const value = function() {
    const e =20;
    console.log(e);
    if(true){
        const e = 30;
        console.log(e);
    }
    console.log(e);
}
value();



console.log(typeof data);
var data = 10;
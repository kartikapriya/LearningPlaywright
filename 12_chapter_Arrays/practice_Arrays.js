console.log(typeof undefined);  // "undefined"
console.log(typeof null);  // "object" (known JS quirk)

console.log(" hi ")// "object" (known JS quirk)

let arr = [1,2,3];
console.log(arr.slice()); // "1,2,3"
console.log(arr.sort()); // "1,2,3"
console.log(arr.slice().sort().join(" ")); // "1 2 3"
console.log(arr.slice().sort((a, b) => a - b).join(" ")); // "1 2 3"
console.log(arr.slice().sort((a, b) => b - a).join(" ")); // "3 2 1"
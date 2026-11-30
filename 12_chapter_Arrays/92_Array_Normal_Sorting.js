let nums = [10,1,21,2];
nums.sort((a,b) => a-b);
console.log(nums);
nums.sort((a,b) => b-a);
console.log(nums);

let fruit = ['A','D','c','E','B','f'];
fruit.sort((a,b) => a.localeCompare(b)); // Ascending Order
console.log(fruit);
fruit.sort((a,b) => b.localeCompare(a)); // Descending Order
console.log(fruit);



let fruits = ['Apple','Blueberry','Pineapple','Banana',"Cherry"];
fruits.sort((a, b) => a.localeCompare(b));
// fruits.sort();
console.log(fruits);


let value = ["b", "B", "a", "A"];
console.log(value);
console.log(value.sort());
console.log(value.sort((a,b) => a.localeCompare(b)));



// arrow Functions
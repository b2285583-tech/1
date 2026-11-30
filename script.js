const name = "Раяна";
let age = 14;

age++;

console.log("Меня зовут " + name + ", через год мне будет " + age + " лет.");


let string = "Привет";
let number = 25;
let boolean = true;
let undefinedValue;
let nullValue = null;

console.log(typeof string);
console.log(typeof number);
console.log(typeof boolean);
console.log(typeof undefinedValue);
console.log(typeof nullValue);


console.log((15 + 5) * 2 - 3);
console.log(20 % 6);
console.log(3 ** 4);
console.log(100 / 8);



let price = 250;
let quantity = 3;
let discount = 100;

let total = price * quantity - discount;

console.log("Итог к оплате: " + total + " руб.");




console.log("5" + 5);
console.log("5" - 2);



let a = 3;
let b = 8;

a = a + b;
b = a - b;
a = a - b;

console.log("a =", a);
console.log("b =", b);
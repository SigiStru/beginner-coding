// Array destructuring | 2026-12-23

const numbers = [10, 0, null, undefined, 50];

const [
    a = 100,
    b = 200,
    c = 300,
    d = 400,
    e = 500,
    f = 600
] = numbers;

console.log(a);
console.log(b);
console.log(c);
console.log(d);
console.log(e);
console.log(f);

const [ , , , , lastNumber = 100] = numbers;
console.log(lastNumber);

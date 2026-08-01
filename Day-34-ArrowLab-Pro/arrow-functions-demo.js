// Arrow Function

const multiply = (a, b) => a * b;

console.log(multiply(5, 10));

// Default Parameter

function greet(name = 'Guest') {
  console.log(`Hello ${name}`);
}

greet();

greet('Subhash');

// Rest Parameter

function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(10, 20, 30, 40));

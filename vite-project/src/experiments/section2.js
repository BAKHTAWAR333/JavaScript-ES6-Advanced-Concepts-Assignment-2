console.log(" Section 2: Behind the Scenes ");

// Task 2.1 – Hoisting
try {
  console.log(a);
} catch (e) {
  console.log("let error:", e.message);
}

let a = 10;

test();

function test() {
  console.log("function hoisted");
}

// Task 2.2 – Call Stack
function one() {
  console.log("enter one");
  two();
  console.log("exit one");
}

function two() {
  console.log("enter two");
  console.log("exit two");
}

one();

setTimeout(() => {
  console.log("async executed");
}, 0);

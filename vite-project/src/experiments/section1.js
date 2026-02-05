console.log("Section 1: Array Methods ");

// Task 1.1
const data = [12, 7, 19, 3];

console.log("MAP:");
data.map((n, i) => {
  console.log("map index:", i, "value:", n);
  return n * 2;
});

console.log("FOREACH:");
const fe = [];
data.forEach((n, i) => {
  console.log("forEach index:", i, "value:", n);
  fe.push(n * 2);
});

console.log("REDUCE:");
data.reduce((acc, n, i) => {
  console.log("reduce acc:", acc, "value:", n, "index:", i);
  return acc + n;
}, 0);

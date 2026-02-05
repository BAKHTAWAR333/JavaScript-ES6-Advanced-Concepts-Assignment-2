console.log("Section 3: Destructuring & Spread ");

// Destructuring
const user = { name: "Bakhtawar" };
const { name, age = 20 } = user;
console.log(name, age);

// Rest
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(2, 5));
console.log(sum(2, 5, 10));

// Spread vs Reference
const original = {
  title: "JS",
  meta: { level: "advanced" }
};

const copy = { ...original };
copy.meta.level = "changed";

console.log("original:", original);
console.log("copy:", copy);

console.log("===== FINAL PROJECT: JavaScript Data Processor App =====");

/*
  Dataset: You MUST edit values at least once
*/
const students = [
  { id: 1, name: "Ali", marks: 78, active: true },
  { id: 2, name: "Sara", marks: 42, active: false },
  { id: 3, name: "Usman", marks: 91, active: true },
  { id: 4, name: "Ayesha", marks: 66, active: true },
];

console.log("Initial Dataset:", students);


// STEP 1: FILTER (only active students)
const activeStudents = students.filter(student => {
  console.log("FILTER → checking:", student.name, student.active);
  return student.active === true;
});

console.log("After filter (active students):", activeStudents);


// STEP 2: MAP (transform structure using destructuring + spread)
const processedStudents = activeStudents.map(student => {
  const { name, marks } = student;

  console.log("MAP → processing:", name, marks);

  return {
    ...student,
    grade: marks >= 80 ? "A" : marks >= 60 ? "B" : "C"
  };
});

console.log("After map (graded students):", processedStudents);


// STEP 3: REDUCE (calculate average marks)
const averageMarks = processedStudents.reduce((acc, student, index, array) => {
  console.log(
    "REDUCE → acc:", acc,
    "| current:", student.marks,
    "| index:", index
  );

  acc += student.marks;

  if (index === array.length - 1) {
    return acc / array.length;
  }

  return acc;
}, 0);

console.log("Average Marks:", averageMarks);


// STEP 4: CLOSURE (private execution counter)
function createRunCounter() {
  let runCount = 0;

  return function () {
    runCount++;
    console.log("Closure → App processed times:", runCount);
  };
}

const trackRun = createRunCounter();

trackRun();
trackRun();


// STEP 5: SPREAD vs REFERENCE CHECK
const originalData = {
  title: "Student Report",
  meta: {
    year: 2026
  }
};

const shallowCopy = { ...originalData };
const referenceCopy = originalData;

shallowCopy.meta.year = 2030;

console.log("Original:", originalData);
console.log("Shallow Copy:", shallowCopy);
console.log("Reference Copy:", referenceCopy);


// EXPERIMENT LOGS (runtime surprises)


console.log(" EXPERIMENT LOGS ");
console.log("1. Filter controls how many times map & reduce run");
console.log("2. Spread does NOT deep copy nested objects");
console.log("3. Closure preserved runCount between calls");

console.log("===== FINAL PROJECT END =====");

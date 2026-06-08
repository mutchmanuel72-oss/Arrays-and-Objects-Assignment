/*********
 * QUESTION 1
 * Student Array
 *********/

const students = [
  { id: 1, name: "Alice Johnson", age: 20, grades: [85, 92, 78] },
  { id: 2, name: "Benjamin Egbo", age: 22, grades: [60, 75, 70] },
  { id: 3, name: "Chinedu Okafor", age: 19, grades: [95, 88, 90] },
  { id: 4, name: "Maria Williams", age: 21, grades: [55, 48, 62] },
  { id: 5, name: "John Ezeh", age: 23, grades: [72, 68, 74] }
];

/***********************
 * QUESTION 2
 * Calculate Average
 ***********************/

function calculateAverage(grades) {
  const sum = grades.reduce((acc, grade) => acc + grade, 0);
  return Number((sum / grades.length).toFixed(2));
}

const studentsWithAverage = students.map(student => {
  return {
    student,
    average: Number(calculateAverage(student.grades).toFixed(2))
  };
});

console.log("Students with Average:");
console.log(studentsWithAverage);

/***********************
 * QUESTION 3
 * Filter Passing Students
 ***********************/

function getPassingStudents(students) {
  return students.filter(student => student.average >= 60);
}

const passing = getPassingStudents(studentsWithAverage);

console.log("\nPassing Students:");
console.log(passing);

/***********************
 * QUESTION 4
 * Functions & Callbacks
 ***********************/

function processStudents(students, callback) {
  return students.map(student => callback(student));
}

function addLetterGrade(student) {
  let grade;

  if (student.average >= 90) grade = "A";
  else if (student.average >= 80) grade = "B";
  else if (student.average >= 70) grade = "C";
  else if (student.average >= 60) grade = "D";
  else grade = "F";

  return {
    student,
    letterGrade: grade
  };
}

function addStatus(student) {
  return {
    student, 
    status: student.average >= 60 ? "Pass" : "Fail"
  };
}

const studentsWithGrades = processStudents(studentsWithAverage, addLetterGrade);
console.log("\nStudents with Letter Grades:");
console.log(studentsWithGrades);

const studentsWithStatus = processStudents(studentsWithAverage, addStatus);
console.log("\nStudents with Status:");
console.log(studentsWithStatus);

/***********************
 * QUESTION 5
 * Find Student by ID
 ***********************/

function findStudentById(students, id) {
  const found = students.find(student => student.id === id);
  return found || null;
}

const student = findStudentById(students, 2);

console.log("\nFind Student by ID:");
console.log(student);
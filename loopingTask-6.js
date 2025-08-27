// ### Task 6
// Given an array of student objects, print each student’s name and marks.

// ```
// [
//   { name: "John", marks: 85 },
//   { name: "Alice", marks: 90 }
// ]
// ```

// # Expected ooutput: 
// ```
// John scored 85
// Alice scored 90
// ```

let students ={
    student1 : { name: "John", marks: 85 },
    student2 :{ name: "Alice", marks: 90 }
}
let student1Name = students.student1.name;
let student1Marks = students.student1.marks;
console.log(student1Name, "scored", student1Marks);

let student2Name = students.student2.name;
let student2Marks = students.student2.marks;
console.log(student2Name, "scored", student2Marks);
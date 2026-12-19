//5. Find the first student with grade A

let students = [
    { name: 'Ram', grade: 'B' },
    { name: 'Shyam', grade: 'A' },
    { name: 'Hari', grade: 'C' },
    { name: 'Sita', grade: 'A' },
    { name: 'Gita', grade: 'B' }
];

let firstStudentWithGradeA = students.find(function(student) {
    return student.grade === 'A';
});
console.log(firstStudentWithGradeA); // Output: { name: 'Shyam', grade: 'A' }   
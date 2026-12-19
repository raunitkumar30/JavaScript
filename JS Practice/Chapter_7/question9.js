//9. Use some() to check if any student failed

let students = [
    { name: 'Ram', grade: 'B' },
    { name: 'Shyam', grade: 'A' },
    { name: 'Hari', grade: 'C' },
    { name: 'Sita', grade: 'A' },
    { name: 'Gita', grade: 'B' }
];

let hasFailedStudent = students.some(function(student) {
    return student.grade === 'C';
});
console.log(hasFailedStudent); // Output: true
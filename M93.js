const students = [
    { name: "Arun", marks: 85 },
    { name: "Divya", marks: 55 },
    { name: "Kumar", marks: 75 },
    { name: "Priya", marks: 45 },
    { name: "Ravi", marks: 90 }
];

const result = students.filter(student => student.marks > 60);

result.forEach(student => {
    console.log(student.name);
});
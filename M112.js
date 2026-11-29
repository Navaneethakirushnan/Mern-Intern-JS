const students = new Map();

students.set(101, "Arun");
students.set(102, "Priya");
students.set(103, "Kumar");
students.set(104, "Divya");

console.log(students.get(101));
console.log(students.get(103));

for (const [rollNo, name] of students) {
    console.log(rollNo, "=>", name);
}
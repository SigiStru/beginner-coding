// Student lookup | 2026-12-21

const students = [
    { id: 101, name: "Amir", score: 85, active: true },
    { id: 102, name: "Adnan", score: 95, active: false },
    { id: 103, name: "Emir", score: 45, active: true },
    { id: 104, name: "Haris", score: 72, active: true },
    { id: 105, name: "Jasmin", score: 30, active: false }
];

const getStudentInfo = (students, id, prop) => {
    for (let i = 0; i < students.length; i++) {
        const student = students[i];
        if (student.id === id) {

            if (!student.hasOwnProperty(prop)) {
                return "Property not found";
            }

            if (prop === "score" && student.active === false) {
                return "Student inactive";
            }

            if (prop === "score" && student.score < 50) {
                return "Exam failed";
            }
            return student[prop];
        }
    }

    return "Student not found";
};

console.log(getStudentInfo(students, 101, "name"));
console.log(getStudentInfo(students, 101, "score"));
console.log(getStudentInfo(students, 102, "score"));
console.log(getStudentInfo(students, 102, "name"));
console.log(getStudentInfo(students, 103, "score"));
console.log(getStudentInfo(students, 105, "score"));
console.log(getStudentInfo(students, 104, "city"));
console.log(getStudentInfo(students, 999, "name"));
console.log(getStudentInfo(students, 102, "active"));
console.log(getStudentInfo([], 101, "name"));

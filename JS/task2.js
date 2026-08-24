var person = {
    fullName: 'Malak Mahmoud',
    age: 23,
    gender: 'Female',
    job: 'Engineer',
    salary: 2000,
    city: 'cairo',
    isStudent: true,

    husband: {
        fullName: 'Mohammed Ahmed',
        age: 22,
        gender: 'male',

        son: {
            fullName: 'Nader Ahmed',
            age: 8,
            gender: 'Male'
        }
    },
    eat: function(meal) {
        console.log(`Eating ${meal}`);
    }
};

console.log(person.fullName);
console.log(person.husband.fullName);
console.log(person.husband.age);

console.log(`Son Age: ${person.husband.son.age}`); // Binding

person.eat('Pizza');
person.eat('Pasta');

// ===============================

let studentName = "Maryam";
let age = 21;
let grade = 90;
let isStudent = true;

console.log("Student Name:", studentName);
console.log("Age:", age);
console.log("Grade:", grade);
console.log("Is Student:", isStudent);


// ===============================

if (grade >= 90) {
    console.log("Excellent");
} else if (grade >= 80) {
    console.log("Good");
} else if (grade >= 70) {
    console.log("Average");
} else if (grade >= 60) {
    console.log("Pass");
} else {
    console.log("Fail");
}


// ===============================

console.log("For Loop:");

for (let i = 0; i <= 10; i++) {
    console.log(i);
}


// ===============================

console.log("While Loop:");

let i = 0;

while (i <= 10) {
    console.log(i);
    i++;
}


// ===============================

console.log("Do While Loop:");

let m = 0;

do {
    console.log(m);
    m++;
} while (m <= 6);


// ===============================

function getAvg(num1, num2) {
    return (num1 + num2) / 2;
}

let average = getAvg(80, 90);

console.log("Average:", average);


// =============================
// 7️⃣ Object
// ===============================

let student = {
    fullName: "Aya Ahmed",
    age: 21,
    gender: "Female",
    city: "Cairo",
    grade: 90,

    study: function(subject) {
        console.log(`Studying ${subject}`);
    }
};

console.log("Student Name:", student.fullName);
console.log("Student Age:", student.age);
console.log("Student City:", student.city);
console.log("Student Grade:", student.grade);

student.study("JavaScript");

// ===============================

let subjects = ["HTML", "CSS", "JavaScript", "Bootstrap"];

console.log("Subjects:");

for (let x = 0; x < subjects.length; x++) {
    console.log(subjects[x]);
}
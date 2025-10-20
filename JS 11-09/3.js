// Constructor function
function Student(name, age, grade) {
    this.name = name;
    this.age = age;
    this.grade = grade;

    this.getDetails = function () {
        return `${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    };
}

// Creating objects
const student1 = new Student("Ali", 20, "A");
const student2 = new Student("Sara", 19, "B");

console.log(student1.getDetails()); 
console.log(student2.getDetails()); 

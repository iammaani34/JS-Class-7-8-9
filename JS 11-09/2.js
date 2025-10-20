 class person1 {
    constructor() {
        this.name = "John";
        this.age = 25;
    }
    getFullName() {
        return `${this.name} ${this.age}`;
    }
}
class person2 extends person1 {
   
    } 

const p2 = new person2();
console.log(p2.getFullName());

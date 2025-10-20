const obj1 ={
    fname: "John",
    lname: "Doe",
    age: 25,

    getFullName: function() {
        return `${this.fname} ${this.lname}`;
    }
}

obj2 = {
}

obj2.__proto__ = obj1;

console.log(obj2.getFullName());
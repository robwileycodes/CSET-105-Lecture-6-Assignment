let car = {
    make: "Chevy",
    model: "Silverado Classic",
    year: 2007,
    color: "Dark Blue",
    start: function() {
        return "The car has started";
    }
}
console.log(car.start())

let person = {
    firstName: "John", 
    lastName: "Doe", 
    age: 25, 
    city: "Lancaster",
    occupation: "student",
    greet: function() {
        console.log("Hi, my name is " + this.firstName + " " + this.lastName + " and I am " + this.age + " years old.")
    }
}
person.age = 30

let student = {
    name: {
        fName: "Collin",
        lName: "Williams",
        fullName: function() {
            return this.fName + " " + this.lName;
        }
    },
    age: 19,
    courses: ["CSET", " Business", " Public Speaking"],
    printInfo: function() {
        console.log("full name: " + student.name.fullName() + ", courses: " + this.courses)
    }
}

let laptop = '{ "Type": "Macbook", "model": "Pro"}';
let laptopObj = JSON.parse(laptop)
laptopObj.price = 1200
let laptopString = JSON.stringify(laptopObj);


class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
        this.birthday = age + 1;
    }

    greeting() {
        console.log('Hi! I\'m ' + this.name + '. I\'m ' + this.age + ' years old')
    }
    newAge() {
        console.log("Happy Birthday " + this.name + '! You\'ve now turned ' + this.age + ' years old!')
    }
}

class bankAccount {
    constructor(owner, balance) {
        this.owner = owner;
        this.balance = balance;
    }
    deposit(num) {
            this.balance = num + this.balance;
        }
    withdrawl(num2) {
            this.balance = this.balance - num2;
    }
    displayBalance() {
        console.log("Balance: $" + this.balance)
    }
}

class Animal {
    constructor(name, sound) {
        this.name = name;
        this.sound = sound;
    }
    makeSound() {
        console.log('A ' + this.name + ' says, \"' + this.sound + '\"')
    }
}

console.log(person.firstName + " " + person.lastName);
console.log(person[`firstName`] + " " + person[`lastName`]);
person.greet();
student.printInfo();
console.log(laptopString);
let logan = new Person("Hello Logan", 19)
logan.greeting();
let collin = new Person("Collin", 19)
collin.greeting();
collin.newAge();
let acc = new bankAccount("Rob", 0);
acc.deposit(500);
acc.withdrawl(433);
acc.displayBalance();
let dog = new Animal('dog', 'woof')
dog.makeSound();
let cat = new Animal('cat', 'meow')
cat.makeSound();


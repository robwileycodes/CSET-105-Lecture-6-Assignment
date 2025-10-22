// js object 
let person1 = {
    firstName: "John",
    lastName: "Doe",
    age: 50,
    eyeColor: "blue",
    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
}

// array in object 
let person2 = {
    name: ['Bob', 'Smith'],
    age: 32,
    gender: 'male',
    interests: ['music', 'skating'],
    bio: function(){
        alert(this.name[0] + " " + this.name[1])
    },
    greeting: function() {
        alert('Hi I\'m ' + this.name[0] + ".")
    }
}

// to access object
console.log(person1.firstName)
console.log(person1.fullName())

// JSON
let text = '{ "type": "laptop", "model": "Macbook Pro"}';
let object = JSON.parse(text);
console.log(object);
console.log(object.type);
console.log(object['model']);

// OOP
function createNewPerson(name, age) {
    const obj = {};
    obj.name = name
    obj.age = age
    obj.greeting = function() {
        console.log('Hi! I\'m ' + obj.name + '. I\'m ' + age + ' years old.')
    }
    return obj;   
}
const collin = createNewPerson('Collin', "19");
console.log(collin.name);
collin.greeting();

class Person {
    constructor(name) {
        this.name = name;
    }

    greeting() {
        console.log('Hi! I\'m ' + this.name + '.')
    }
}
let logan = new Person("Hello Logan")
logan.greeting();

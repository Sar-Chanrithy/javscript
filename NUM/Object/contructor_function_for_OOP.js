// Constructor function for Person objects
function Person(firstname, lastname) {
    this.firstName = firstname;

    this.lastName = lastname;

    this.bio = function () { console.log(`My Fullname is ${this.firstName} ${this.lastName}`) }
}

// Create a Person object
const temp = new Person("dara", "long");

temp.bio();
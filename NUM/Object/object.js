var person = {
    name: "John",
    age: 30,
    gender: "Male",
    interests: ["reading", "traveling", "swimming"],

    bio: function() {
        console.log(
            this.name + " is a " +
            this.age + " year old " +
            this.gender + " who enjoys " +
            this.interests.join(", ") + "."
        );
    },

    greeting: function() {
        console.log("Hi! I'm " + this.name[0] + ".");
    }
};

// Call methods
person.bio();
person.greeting();
let person = {
    firstname: 'Chris',    //Object Literal
    lastname: 'Brown',
    bio: function () {
        console.log(`Username ${this.firstname}`);
    }
};

person.bio(); 
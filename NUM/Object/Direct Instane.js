let person = new Object();   // Direct Instance
person.firstname = 'Chris';
person.lastname = 'Brown';
person.bio = function() {
    console.log(`Username ${person.firstname}`);
};

person.bio();
const person = {
  name: 'Subhash',

  greet() {
    console.log('Hello ' + this.name);
  },
};

const user = {
  name: 'Rahul',
};

person.greet();

person.greet.call(user);

person.greet.apply(user);

const newFunction = person.greet.bind(user);

newFunction();

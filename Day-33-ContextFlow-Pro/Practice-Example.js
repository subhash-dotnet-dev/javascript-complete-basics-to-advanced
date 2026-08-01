const student = {
  name: 'Subhash',
};

function welcome(city) {
  console.log(`Welcome ${this.name} from ${city}`);
}

welcome.call(student, 'Hyderabad');

welcome.apply(student, ['Delhi']);

const demo = welcome.bind(student, 'Bengaluru');

demo();

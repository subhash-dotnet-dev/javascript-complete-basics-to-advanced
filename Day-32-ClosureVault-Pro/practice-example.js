function outer() {
  let name = 'Subhash';

  function inner() {
    console.log(name);
  }

  return inner;
}

const demo = outer();

demo();

const a= 10;

const first=()=> {
  second()
  console.log("ami first asbo")
}

const second=()=> {
  third()
  console.log('ami second asbo')
}

const third=()=> {
  console.log('ami third asbo')
}

const b= 20;
first();
console.log('ami sobar ses a asbo');

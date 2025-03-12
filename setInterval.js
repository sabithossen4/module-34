

// setTimeout(()=>{
//   console.log('hellu')
// },4000)


// let count=0;
// setInterval(()=>{
//   count++;
//   console.log(count)
// },3000)


let count=0;
const clockID = setInterval(()=>{
  count++;
  console.log(count)
  if(count>=5){
    clearInterval(clockID)
  }
},1000)


console.log(clockID)

console.log(4)
console.log(5)
console.log(6)
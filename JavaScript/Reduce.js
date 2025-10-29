let nums = [2, 3, 4];
let Reducer=(a, b)=> {
  console.log("invoked");
  return a + b;
}
nums.reduce(Reducer)

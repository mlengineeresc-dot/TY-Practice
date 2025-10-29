let details = {
  name: "person1",
  addr: {
    city: "bnglr",
  },
};

let deep = structuredClone(details);
console.log(details);
console.log(deep);

deep.name = "person2";
deep.addr.city = "dharwad";

console.log(details);
console.log(deep);

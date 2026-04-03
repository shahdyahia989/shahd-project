// function sum(X, y) {
//   console.log(100 + 200);
// }
// sum();
// sum()
// sum()
// sum()
// sum()

// function getlasttwo(get) {
//     return get.slice(-2)
// }
// console.log(getlasttwo("shahd"));

// function getlasttwo(get){
//   let spaceindex = get.lastindexOf("");
//   return get.slice(spaceindex + 1);
// }
// console.log(getlasttwo{ "shahd yahaia"})

// let email=includes.email(shahdyahiamohamed@email.com){

// }

// if (ElementInternals.includes("@") && email.endswith(".com")) {
//     let
//     console.log("yes its email");
//     console.log("user name is");
//     console.log("domain is");

// }

// function ispalindrom(word)
// {
//   let chart=word.split("").reverse().join()
// }
// console.log("shahd");

// function move(str) {
//     let
// }
// function name(str) {
//   let chart =str.length
//   console.log(chart);
// }
// name("egypt");
// name("shahdyahia mohamed")

let std = {
  name: "hamada",
  track: "react",
  age: 30,
  address: {
    city: "cairo",
    street: "el nasr",
    door: {
      number: 10,
      floor: 5,
    },
    parking: ["P15", "P16"],
  },
};
let {
  address: {
    door: { floor: flo },
  },
} = std;

console.log(flo);

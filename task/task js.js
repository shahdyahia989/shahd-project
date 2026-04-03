let sh = document.getElementById("shahd");
setInterval(() => {
  let date = new Date();
  sh.innerHTML = date.toLocaleTimeString();
}, 1000);

// const im = document.getElementById("ime");
// let image = [
//   "044a9aaacab833c0b05e30d71d1d4af90b3ea237.jpg",
//   "1923d67bd4a0cc68fc9e47267f776ae1b40d9283.jpg",
//   "8921646aa10f59a07121b7df947f5536a70ffd36.jpg",
//   "aa64deeec592e1654a787bb670f83680e6fcc546.jpg",
//   "1923d67bd4a0cc68fc9e47267f776ae1b40d9283.jpg",
//   "b4bf7e133074f57fc7a6d780e03bd42c9556b455.jpg",
//   "c1d7e19fc4aa6b0f4fdb04289de189e42f376c1a.jpg",
//   "fb170bb0c395abcd640c7661f6425f40d1d99f2b.jpg",
//   "150c50f9a6de7109be8fae1510596edff2553401.jpg",
//   "8921646aa10f59a07121b7df947f5536a70ffd36.jpg",
//   "Group 6.png",
// ];
// let i = 0;
// setInterval(() => {
//   // console.log(i);
//   console.log("modulos", i % image.length);
//   im.src = image[i % image.length];
//   i++;
// }, 4000);

// setInterval(() => {
//   console.log("hamada");
// }, 5000);

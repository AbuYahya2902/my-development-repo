const button = document.getElementById("btn");
button.addEventListener("click", () => {
  const title = document.getElementById("title");
  //   title.textContent = "You clicked the button!!!!";
  //   console.log("Button was clicked!");
  let x = 4;
  title.textContent = "The value of x is " + x;
  if (x % 2 === 0) {
    console.log("x is even");
  } else {
    console.log("x is odd");
  }
});
let oldPara = document.querySelector(".info");
oldPara.remove();

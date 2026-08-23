// getElementById: selects the single heading and turns it red
let myButton = document.getElementById("button1");
myButton.addEventListener("click", useGetElementById);
function useGetElementById() {
  const heading = document.getElementById("main-heading");
  heading.style.color = "red";
}

// getElementsByClassName: selects all elements with class="text" and turns them blue
function useGetElementsByClassName() {
  const paragraphs = document.getElementsByClassName("text");
  for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.color = "blue";
  }
}

// getElementsByTagName: selects every <p> on the page and makes them bold
function useGetElementsByTagName() {
  const paragraphs = document.getElementsByTagName("p");
  for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.fontWeight = "bold";
  }
}

// querySelector: selects the FIRST element with class="text" and underlines it
function useQuerySelector() {
  const firstText = document.querySelector(".text");
  firstText.style.textDecoration = "underline";
}

// querySelectorAll: selects ALL <p> elements and adds a background highlight
function useQuerySelectorAll() {
  const allParagraphs = document.querySelectorAll("p");
  allParagraphs.forEach((p) => {
    p.style.backgroundColor = "yellow";
  });
}
//Additional methods to manipulate the DOM
// 1- Manipulate an element: change its text content and its styles
function useManipulateParagraph() {
  const thirdParagraph = document.getElementById("third-paragraph");
  thirdParagraph.textContent = "This text has been changed!";
  thirdParagraph.style.color = "blue";
  thirdParagraph.style.backgroundColor = "gold";
}

// 2- Add interactivity with mouseover/mouseout events
function useAddHoverEvents() {
  const thirdParagraph = document.getElementById("third-paragraph");

  //Remember the original background colour so mouseout can restore it
  const defaultBackground = thirdParagraph.style.backgroundColor || "";
  thirdParagraph.addEventListener("mouseover", changeBackground);
  function changeBackground() {
    thirdParagraph.style.backgroundColor = "red";
  }

  // thirdParagraph.addEventListener("mouseover", () => {
  //   thirdParagraph.style.backgroundColor = "red";
  // });

  thirdParagraph.addEventListener("mouseout", () => {
    thirdParagraph.style.backgroundColor = defaultBackground;
  });
}

// 3- Create a new paragraph element and add it to the page
function useCreateParagraph() {
  const newParagraph = document.createElement("p");
  newParagraph.id = "cool-paragraph";
  newParagraph.textContent = "JavaScript is cool";

  const container = document.getElementById("new-paragraph-container");
  container.appendChild(newParagraph);
}

// 4- Remove the newly created paragraph
function useRemoveParagraph() {
  const coolParagraph = document.getElementById("cool-paragraph");
  if (coolParagraph) {
    coolParagraph.remove();
  }
}

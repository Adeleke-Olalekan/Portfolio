/*const products = [
  { name: "Rice (5kg)", price: 9500, inStock: true },
  { name: "Beans (2kg)", price: 4200, inStock: false },
  { name: "Garri (2kg)", price: 2800, inStock: true },
  { name: "Palm Oil (1L)", price: 3500, inStock: true },
  { name: "Spaghetti", price: 1200, inStock: false }
];

//A traditional for loop gives you full control over how the loop runs. You decide where it starts, when it stops, and how it moves.
for (let i = 0; i < products.length; i++) {
  console.log(`${products[i].name} costs ₦${products[i].price}`);
}

//forEach() goes through every item in an array and performs an action on each item.
// Go through every product and print it's name and doubled price.
products.forEach((product) => {
  console.log(`${product.name} doubled costs ${product.price *2}`);
})

//map() goes through every item in an array, performs an operation on each item, and collects the results into a new array.
// Create a new array containing only the names of all products
const productNames = products.map((product) => {
  return product.name;
});
console.log(`Product names: ${productNames}`);

//filter() is used to select specific items from an array based on a condition.
// Created a new array containing only products that are in stock.
const filteredProducts = products.filter((product) => {
  return product.inStock === true;
});
console.log(filteredProducts);
//filter price also in addition to the instock filter
const lowerpriceProducts = filteredProducts.filter((product) => {return product.price < 4000});
console.log(lowerpriceProducts)

//faster method for filtering with two criteria
const cheappriceProducts = products.filter((product) => {return product.inStock === true && product.price < 4000});
console.log(cheappriceProducts)

//saving forEach in a variable
const result = products.forEach((product) => {
  console.log(`${product.name} doubled costs ${product.price *2}`);
});
console.log(result)*/



/* ==========================================
   SELECT AND CHANGE (DOM MANIPULATION)
========================================== */

//Greeting based on time of day

const greeting = document.createElement("p");
const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good morning!";
} else if (hour < 18) {
    greeting.textContent = "Good afternoon!";
} else {
    greeting.textContent = "Good evening!";
}

// Insert greeting above your name
const nameHeading = document.querySelector("p.hello");
nameHeading.before(greeting);


// 2. Change the colour of your name
const nameColor = document.querySelector("h1.name");
nameColor.classList.add("name-color");


// 3. Automatic footer year
const copyright = document.querySelector(".copyright");
copyright.textContent = `© ${new Date().getFullYear()} Olalekan ADELEKE. All rights reserved.`;



/* ==========================================
   BUILD SECTIONS FROM DATA
========================================== */

// 1. Hobbies array
const hobbies = [
    "Reading",
    "Coding",
    "Playing Football",
    "Listening to Music",
    "Travelling"
];

// Find hobbies section
const hobbiesSection = document.querySelector("#hobbies");
const hobbiesMainContainer = hobbiesSection.querySelector(".container");


// Create hobby count
const hobbyCount = document.createElement("p");
hobbyCount.textContent = `I have ${hobbies.length} hobbies.`;
hobbiesMainContainer.append(hobbyCount);


// Create hobby container
const hobbyContainer = document.createElement("div");
hobbyContainer.classList.add("hobby-container");
hobbiesMainContainer.append(hobbyContainer);


// Create hobby cards using forEach()
hobbies.forEach(function(hobby) {
    const hobbyCard = document.createElement("div");
    hobbyCard.classList.add("hobby-card");
    hobbyCard.textContent = hobby;
    hobbyContainer.append(hobbyCard);
});



// READ MORE / READ LESS

// Select all hobby cards
const hobbyCards = document.querySelectorAll(".hobby-card");

// Hide all hobby cards except the first one
hobbyCards.forEach(function(card, index) {
    if (index > 0) {
        card.hidden = true;
    }
});

// Create Read More button
const readMoreButton = document.createElement("button");
readMoreButton.textContent = "Read more";

// Insert button after the hobby container
hobbyContainer.after(readMoreButton);


// Track whether hobbies are expanded
let isHobbiesExpanded = false;


// Add click event
readMoreButton.addEventListener("click", function() {
    isHobbiesExpanded = !isHobbiesExpanded;
    hobbyCards.forEach(function(card, index) {
        if (index > 0) {
            card.hidden = !isHobbiesExpanded;
        }
    });

    // Update button text
    readMoreButton.textContent = isHobbiesExpanded
        ? "Read less"
        : "Read more";
});



//Skills array of objects

const skills = [
    { name: "HTML", level: "Good" },
    { name: "CSS", level: "Good" },
    { name: "JavaScript", level: "Beginner" },
    { name: "Figma", level: "Good" },
    { name: "UI/UX Design", level: "Good" },
    { name: "GoHighLevel", level: "Good" }
];


// Create skills section

const skillsSection = document.createElement("section");

skillsSection.id = "skills";

const skillsContainer = document.createElement("div");

skillsContainer.classList.add("container");

const skillsHeading = document.createElement("h2");

skillsHeading.classList.add("section-title");

skillsHeading.textContent = "My Skills";

const skillsUnderline = document.createElement("div");

skillsUnderline.classList.add("section-title-underline");

const skillCards = document.createElement("div");

skillCards.classList.add("skill-container");


// Append elements

skillsSection.append(skillsContainer);

skillsContainer.append(
    skillsHeading,
    skillsUnderline,
    skillCards
);


// Insert skills section after hobbies

hobbiesSection.after(skillsSection);


// Display skills using forEach()

skills.forEach(function(skill) {

    const skillCard = document.createElement("div");

    skillCard.classList.add("skill-card");

    skillCard.textContent = `${skill.name} - ${skill.level}`;

    skillCards.append(skillCard);

});


// Adding Portfolio Section

const portfolioSection = document.createElement("section");
portfolioSection.id = "portfolio";

const portfolioContainer = document.createElement("div");
portfolioContainer.classList.add("container");

const portfolioHeading = document.createElement("h2");
portfolioHeading.classList.add("section-title");
portfolioHeading.textContent = "My Projects";

const portfolioUnderline = document.createElement("div");
portfolioUnderline.classList.add("section-title-underline");

const portfolioContent = document.createElement("div");
portfolioContent.classList.add("portfolio-content");

// Append elements

portfolioSection.append(portfolioContainer);
portfolioContainer.append(
    portfolioHeading,
    portfolioUnderline,
    portfolioContent
);

// Insert portfolio section after skills section

skillsSection.after(portfolioSection);

//portfolio projects array
const portfolioProjects = [
    { title: "Mama's Kitchen", description: "A responsive web design showing Mama's ready-to-eat meals available for delivery.", link: "https://mini-cart-one.vercel.app/", tools: ["HTML, ", "CSS, ", "JavaScript"], image: "Mama's Kitchen.png" },
    { title: "Travel Website", description: "A website design for a travel agency that allows their customer to see the services they offer and to book a trip.", link: "https://www.figma.com/design/gwzqMkJrOQOLYp9CZzUkwC/Designs?node-id=0-1&t=4dYiIuStk05D2M8r-1", tools: ["Figma"], image: "Travel UI.png" },
    { title: "Project 3", description: "A finance mobile app prototype. Still a work in progress.", link: "https://example.com/project3", tools: ["Figma"], image: "https://via.placeholder.com/150" },
    { title: "Estate Pinnacle", description: "A real estate website design", link: "https://www.figma.com/design/gwzqMkJrOQOLYp9CZzUkwC/Designs?node-id=167-2&t=qh1lNOAmhZtqjf9i-1", tools: ["Figma"], image: "Real Estate.png" }
];

//display portfolio projects using forEach()

portfolioProjects.forEach(function(project) {
    const projectCard = document.createElement("div");
    projectCard.classList.add("project-card");

    const projectImage = document.createElement("img");
    projectImage.src = project.image;
    projectImage.alt = project.title;

    const projectInfo = document.createElement("div");
    projectInfo.classList.add("project-info");

    const projectTitle = document.createElement("h3");
    projectTitle.textContent = project.title;

    const projectDescription = document.createElement("p");
    projectDescription.textContent = project.description;

    const projectTools = document.createElement("div");
    projectTools.classList.add("project-tools");

    project.tools.forEach(function(tool) {
        const toolElement = document.createElement("span");
        toolElement.textContent = tool;
        toolElement.classList.add("tool");
        projectTools.append(toolElement);
    });

    const projectLink = document.createElement("a");
    projectLink.href = project.link;
    projectLink.textContent = "View Project";
    projectLink.target = "_blank";

    projectInfo.append(projectTitle, projectDescription, projectTools, projectLink);
    projectCard.append(projectImage, projectInfo);
    portfolioContent.append(projectCard);
});

// Add read more / read less functionality for portfolio projects

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(function(card, index) 
    {if (index > 1) {card.hidden = true;}
});

const readMorePortfolioButton = document.createElement("button");
readMorePortfolioButton.textContent = "Read more";

portfolioContent.after(readMorePortfolioButton);

let isPortfolioExpanded = false;

readMorePortfolioButton.addEventListener("click", function() {
    isPortfolioExpanded = !isPortfolioExpanded;

    projectCards.forEach(function(card, index) {
        if (index > 1) {
            card.hidden = !isPortfolioExpanded;
        }
    });

    readMorePortfolioButton.textContent = isPortfolioExpanded ? "Read less" : "Read more";
});



/* ==========================================
 EVENT LISTENERS
========================================== */


//DARK MODE WITH LOCAL STORAGE

const themeButton = document.querySelector("#theme-toggle");


// Load previously saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}


// Update button text based on current theme

function updateThemeButton() {
    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ Light Mode";
        themeButton.style.backgroundColor = "#caf0f8";
        themeButton.style.color = "#03045e";
    } else {
        themeButton.textContent = "🌙 Dark Mode";
        themeButton.style.backgroundColor = "#03045e";
        themeButton.style.color = "#caf0f8";
    }
}

// Set the correct button text when page loads
updateThemeButton();


// Toggle dark mode when clicked

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");

    } else {
        localStorage.setItem("theme", "light");
    }
    updateThemeButton();
});


// 3. WELCOME BUTTON

const welcomeButton = document.querySelector(".primary-btn");


// Create message element

const welcomeMessage = document.createElement("span");
welcomeButton.after(welcomeMessage);


// Add event listener

welcomeButton.addEventListener("click", function() {
    welcomeMessage.textContent = "Thanks for visiting!😊";
});



// 4. LIKE COUNTER

const likeButton = document.createElement("button");
likeButton.textContent = "👍Like my portfolio";
const likeCount = document.createElement("span");
likeCount.textContent = "Likes: 0";

// Add button and counter to home section

document.querySelector(".home-content").append(
    likeButton,
    likeCount
);

// Set initial likes

let likes = 0;


// Add click event

likeButton.addEventListener("click", function() {
    likes++;
    likeCount.textContent = `Likes: ${likes}`;
});

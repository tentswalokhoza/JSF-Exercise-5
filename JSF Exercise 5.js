// TODO: Create a multiline string using template literals
const message = `
Hello,
This is a multiline string
created using template literals!
`;
console.log(message);

// TODO: Create a function that uses template literals for HTML generation
function generateCard(title, content) {
  return `
    <div class="card">
      <h2>${title}</h2>
      <p>${content}</p>
    </div>
  `;
}

// TODO: Convert regular functions to arrow functions
const add = (a, b) => a + b;
const greet = name => `Hello, ${name}!`;

// TODO: Use arrow functions with array methods
const numbers = [1, 2, 3, 4, 5];
const squaredNumbers = numbers.map(num => num * num);
console.log(squaredNumbers);
console.log(generateCard("Card Title", "This is the content of the card."));
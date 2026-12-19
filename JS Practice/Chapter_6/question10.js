// Higher-Order Function: takes a function as an argument
function transformText(text, transformerFn) {
  return transformerFn(text);
}

// Helper function
const toUpper = (str) => str.toUpperCase();

transformText("hello world", toUpper); // "HELLO WORLD"
// ### Task 1

// Write a JavaScript code to reverse the array colors `without using the reverse method`.

// **Input:**
// `const colors = ['red', 'blue', 'green', 'yellow', 'orange']`

// **Output:**

// `['orange', 'yellow', 'green', 'blue', 'red']`

const colors = ['red', 'blue', 'green', 'yellow', 'orange'];

let reversedColorsArray = [];

for(let color of colors){
    reversedColorsArray.unshift(color);
    console.log(color);
}

console.log(reversedColorsArray);
// @ts-check

// TODO: Create an empty array called colors
// TODO: Add three colors to the array using push()
// TODO: Create another array called numbers with five numbers
// TODO: Remove the last color from the colors array
// TODO: Add a new color to the beginning of the colors array
// TODO: Print the length of both arrays

/**
 *  @type {Array<string>}
 */
const colors = [];

/**
 * add colors to the the array
 */
colors.push("red", "green", "blue");

/**
 * @type {Array<number>}
 */
const numbers = [1, 2, 3, 4, 5];
 

/**
 * remove last color from the array
 */
colors.pop();

/**
 * add a new color to the beginning of the array
 */
colors.unshift("yellow");


/**
 * print the length of both arrays
 */
console.log(colors.length);
console.log(numbers.length);
console.log(colors);
console.log(numbers);
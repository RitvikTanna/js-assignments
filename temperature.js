// Given array of temperatures in Celsius
const temperatures = [32, 35, 28, 40, 38, 30, 42];

// 1. filter() → get temperatures above 35°C
let result1 = temperatures.filter(temp => temp > 35);
console.log("Temperatures above 35°C:", result1);

// 2. map() → convert Celsius to Fahrenheit
let result2 = temperatures.map(temp => (temp * 9 / 5) + 32);
console.log("Temperatures in Fahrenheit:", result2);

// 3. reduce() → calculate average temperature
let sum = temperatures.reduce((acc, element) => acc + element, 0);
let average = sum / temperatures.length;
console.log("Average temperature:", average);

// 4. find() → first temperature above 40°C
let result4 = temperatures.find(temp => temp > 40);
console.log("First temperature above 40°C:", result4);

// 5. findIndex() → index of temperature 28°C
let result5 = temperatures.findIndex(temp => temp === 28);
console.log("Index of temperature 28°C:", result5);

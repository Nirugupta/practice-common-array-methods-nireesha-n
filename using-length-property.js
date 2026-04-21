/*
Task 1: Create the Order System
Create two arrays:
● The drinks array stores three drink orders (e.g., “Latte”, “Tea”, “Espresso”).
● The pastry array stores three pastry orders (e.g., “Croissant”, “Muffin”,
“Bagel”).

*/

let drinks = ["Latte", "Tea", "Espresso"];
let pastry = ["Croissant", "Muffin", "Bagel"];

/*
Task 2: Log the number of drinks and number of pastries by using .length on each
row.
*/

console.log(`Number of drinks available in our cafe today: ${drinks.length}`);
console.log(`Number of pastries available in our cafe today: ${pastry.length}`);

/*
Task 3: Access Orders Using Bracket Notation
Use bracket notation to log a specific drink and a specific pastry using
hardcoded numbers. For example, you might want to log the first drink and last
pastry. Do this for three combinations.
*/
//Task 4: Access Orders Dynamically with Variables
console.log(
  `Our popular drink ${drinks[0]} pairs great with ${pastry[pastry.length - 1]}`,
);

console.log(`Our most selled drink ${drinks[1]} pairs great with ${pastry[0]}`);

console.log(
  `Our affordable drink ${drinks[drinks.length - 1]} pairs great with ${pastry[1]}`,
);

/*Task 5: Write a loop that logs all the items in the drink category, ensuring the loop
dynamically adjusts to the number of items using .length.
*/
for (let i = 0; i < drinks.length; i++) {
  console.log(`we have ${drinks[i]}`);
}

/*Task 6: Add a New Order & Track Length
Suppose a new order has been placed: a customer ordered a flat white. Add “flat
white” to the drinks category dynamically. Log the updated number of drinks after
the addition.
*/

drinks.push("flat white");
console.log(
  `Number of drinks available with our new addition ${drinks[drinks.length - 1]} are ${drinks.length} `,
);

/*Declare two variables and use them with bracket notation to log the selected order
dynamically.*/
let drinkIndex = 3;
let pastryIndex = 0;
console.log(`New order is: ${drinks[drinkIndex]} and ${pastry[pastryIndex]}`);

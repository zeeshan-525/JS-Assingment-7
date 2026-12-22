// ==========================================
// Step 2: for Loop (Simple Counting)
// Real-life example: Teacher printing roll numbers from 1 to 5
// ==========================================
console.log("--- Step 2: for Loop (Roll Numbers 1 to 5) ---");

// Start at 1, run while i <= 5, and increase i by 1 each time
for (let i = 1; i <= 5; i++) {
  console.log("Roll Number: " + i);
}

// ==========================================
// Step 3: while Loop (Simple Condition)
// Real-life example: Shop selling items 1 to 3 until stock runs out
// ==========================================
console.log("--- Step 3: while Loop (Items 1 to 3) ---");

let item = 1; // Starting item number

// Loop continues as long as the condition (item <= 3) is true
while (item <= 3) {
  console.log("Item Number: " + item);
  item++; // Increase item by 1 so the loop eventually stops
}

// ==========================================
// Step 4: do-while Loop (Run at Least Once)
// Real-life example: Website asking the user to enter a correct PIN
// ==========================================
console.log("--- Step 4: do-while Loop (PIN Check) ---");

const correctPin = "1234"; // Stored as a string so leading zeros (like "0123") still work
let enteredPin;

// do-while guarantees the user is prompted at least once before checking the condition
do {
  enteredPin = prompt("Enter your PIN (Hint: 1234):");

  // Exit safely if the user clicks Cancel
  if (enteredPin === null) {
    console.log("PIN entry was cancelled by the user.");
    break;
  }

  // Tell the user if their entry does not match
  if (enteredPin !== correctPin) {
    alert("Incorrect PIN. Please try again.");
  }
} while (enteredPin !== correctPin);

// Show the success popup only when the entered PIN matches
if (enteredPin === correctPin) {
  alert("Success! Correct PIN entered.");
  console.log("PIN verified successfully.");
}

// ==========================================
// Step 5: Loop with User Input
// Real-life example: Ask how many times to print "Hello"
// ==========================================
console.log("--- Step 5: Loop with User Input ---");

const userInput = prompt("How many times do you want to print Hello?");
const count = Number(userInput); // Convert text input from prompt() into a number

// Verify the user entered a positive whole number
if (
  userInput !== null &&
  userInput.trim() !== "" &&
  Number.isInteger(count) &&
  count > 0
) {
  for (let i = 1; i <= count; i++) {
    console.log("Hello");
  }
} else {
  console.log(
    "Invalid input. Please refresh and enter a positive whole number.",
  );
}

// ==========================================
// Bonus (Optional): Extra Loop Practice
// ==========================================

// Bonus 1: Print numbers from 10 down to 1
console.log("--- Bonus 1: Numbers from 10 to 1 ---");
for (let i = 10; i >= 1; i--) {
  console.log(i);
}

// Bonus 2: Print even numbers from 1 to 10
console.log("--- Bonus 2: Even Numbers from 1 to 10 ---");
// Start at 2 and add 2 each time to hit every even number up to 10
for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}

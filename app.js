// Scenario 2: Smart Home Thermostat (prompt + variables + alert)

// Step 1: Current room temperature lena (example: 72.5)
let currentTemp = Number(prompt("Enter current room temperature (e.g., 72.5):"));

// Step 2: Target temperature lena (example: 68)
let targetTemp = Number(prompt("Enter target temperature you want (e.g., 68):"));

// Step 3: AC compressor running? (boolean)
let acInput = prompt("Is the AC compressor running? (yes/no)");
let isACRunning = (acInput.toLowerCase() === "yes");

// Step 4: Eco-Mode on? (boolean)
let ecoInput = prompt("Is Eco-Mode ON? (yes/no)");
let isEcoMode = (ecoInput.toLowerCase() === "yes");

// Step 5 (Challenge): Room gets hotter -> new current temperature update
let newTemp = Number(prompt("Room got hotter! Enter new current temperature (e.g., 74):"));
currentTemp = newTemp; // update current temperature

// Step 6: Result show karna
alert(
  "Smart Thermostat Status" +
  "\nCurrent Temperature: " + currentTemp +
  "\nTarget Temperature: " + targetTemp +
  "\nAC Compressor Running: " + isACRunning +
  "\nEco-Mode: " + isEcoMode
);
//This is profile of a character from Harry Potter series
const firstName = "Harry";
const lastName = "Potter";
const house = "Gryffindor";
const birthYear = 1980;
let currentLocation = "Hogwarts";
const isWizard = true;
currentLocation = "Hogsmeade"; // Updated location

console.log(`The main character is ${firstName} ${lastName}, 
who belongs to the house of ${house}. He was born in ${birthYear} 
and is currently located in ${currentLocation}. Is he a wizard? ${isWizard}.`);
console.log(typeof currentLocation);
console.log(typeof isWizard);
console.log(typeof birthYear);
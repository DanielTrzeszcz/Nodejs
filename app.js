
const fs = require('fs');

const genders = ['male', 'female'];
const maleNames = ['Adam', 'Marek', 'Krzysztof', 'Piotr', 'Tomasz'];
const femaleNames = ['Anna', 'Katarzyna', 'Magda', 'Julia', 'Ola'];
const lastNames = ['Kowalski', 'Nowak', 'Wiśniewski', 'Wójcik', 'Kamiński'];

function randChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const people = [];

for (let i = 0; i < 20; i++) {
  const gender = randChoice(genders);
  const firstName = gender === 'male' ? randChoice(maleNames) : randChoice(femaleNames);
  
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

  const age = Math.floor(Math.random() * (80 - 18 + 1)) + 18;

  const person = {
    gender,
    firstName,
    lastName,
    age
  };

  people.push(person);
}

fs.writeFileSync('people.json', JSON.stringify(people, null, 2), 'utf8');

console.log('Plik people.json został zapisany.');

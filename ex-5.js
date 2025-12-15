// Exercise #5: Concatenate the Alphabets
let companyName = "TechUp";

// Start coding here
let letterStore = [];

for (let i = 0; i < companyName.length; i++) {
  letterStore.push(
    `Number ${i + 1} companyName character is ${companyName[i]}`
  );
}
console.log(letterStore);

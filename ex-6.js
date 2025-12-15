// Exercise #6: Reverse the String
let companyName = "TechUp Thailand";
let reversedCompanyName = "";

// Start coding here
function reverseName(inputName) {
  let splitStr = inputName.split("");
  let empthyArr = [];
  for (let i = splitStr.length - 1; i >= 0; i--) {
    empthyArr.push(splitStr[i]);
  }
  reversedCompanyName = empthyArr.join("");
  return reversedCompanyName;
}

let answer = reverseName(companyName);
console.log(answer);

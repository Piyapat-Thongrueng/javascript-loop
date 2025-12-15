// Exercise #3: Find a Minimum Score
let scores = [100, 20, 3, 1000];
let minScore;
// Start coding here

let findMinScore = function (scoreArr) {
  minScore = scoreArr[0];
  for (let i = 1; i < scoreArr.length; i++) {
    if (scoreArr[i] < minScore) {
      minScore = scoreArr[i];
    }
  }
  return minScore;
};

console.log(findMinScore(scores));

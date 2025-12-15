// Exercise #1: Decrease the Student Scores
let scores = [89, 70, 60, 50, 100, 71];

// Start coding here
let studentScores = [];

for (let i = 0; i < scores.length; i++) {
  studentScores.push(scores[i] - 10);
}

console.log(studentScores);

// Exercise #1: Decrease the Student Scores
let scores = [89, 70, 60, 50, 100, 71];

// Start coding here

function decreseScore(scoreArr) {
    const newStudentScores = [];
    for (let i = 0; i < scoreArr.length; i++) {
      let newScore = scoreArr[i] - 10;
      newStudentScores.push(newScore);
    }
    return newStudentScores;
  }

  console.log(decreseScore(scores));
  
import { useEffect, useState } from "react";

export default function HighScores({timerOn , numMatching}) {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("highScores")) || [];
    setScores(stored);
  }, []);
  useEffect(() => {
    updateTopScores( numMatching.current)
     numMatching.current = 0; 

  } ,[timerOn])

  return (
    <div>
      <h3> Top 5 Scores</h3>
      <ol>
        {scores.map((score, index) => (
          <li key={index}>{score}</li>
        ))}
      </ol>
    </div>
  );
}



function updateTopScores(score){
  let scores = JSON.parse(localStorage.getItem("highScores")) || [];

  scores.push(score);

  scores.sort((a, b) => b - a);


  scores = scores.slice(0, 5);

  localStorage.setItem("highScores", JSON.stringify(scores));
}
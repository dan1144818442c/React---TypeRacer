import { useState , useEffect , useRef } from "react";
import "./styles/main.css";

import Timer from "./components/Timer"
import TextDisplay from "./components/TextDisplay";
import TypingInput from "./components/TypingInput";
import HighScores from "./components/HighScores";
export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timerOn , setTimerOn]   = useState(false);
  const [successWord , setSuccessWord ] =  useState(false);
  const [userInput, setUserInput] = useState("");
  const [wordToMatch, setWordToMatch] = useState("");
  const numMatching = useRef(0);
  useEffect(() => {
    setSuccessWord(false)
}, [wordToMatch])



  const startGame = () => {
    setIsPlaying(true);
    setTimerOn(true);

  };

  return (
    <div>
      <h1>TypeRacer Game !</h1>
      {!isPlaying && <button onClick={startGame}>Start</button>}
      {isPlaying && <p>Game started!</p>}
      
      {isPlaying && <
        Timer 
        startTimer ={ timerOn}
        setTimerOn ={setTimerOn}
        stopIn={ 10}
        numMatching = {numMatching}
         />
         }
      {isPlaying  && <
        TextDisplay
        startTimer = {timerOn}
        successWord = {successWord}
        setSuccessWord = {setSuccessWord}
        wordToMatch = {wordToMatch}
        setWordToMatch = {setWordToMatch}

        
        />
        }

      {isPlaying && timerOn&& < 
      TypingInput
      userInput={userInput}
      setUserInput={setUserInput}
      wordToMatch={wordToMatch}
      setSuccessWord={setSuccessWord}
      numMatching = {numMatching}
      timerOn = {timerOn}
      

      />
      }
      {
        isPlaying &&<
        HighScores
        timerOn={timerOn}
        numMatching={numMatching}
        />
      }

    </div>
  );
}

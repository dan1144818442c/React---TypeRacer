import { useState , useEffect } from "react";
import { word_matching_check } from "../utils/word_matching_check";

export default function TypingInput({userInput , setUserInput , wordToMatch, setSuccessWord  , numMatching , timerOn }) {

  useEffect(() => {
    if (word_matching_check(wordToMatch , userInput )){
        setSuccessWord(true);
        numMatching.current += 1;
    };
  } , [userInput])

  useEffect(() =>{
    
    setUserInput("")
  }  , [wordToMatch])
  return (
    <input
      value={userInput}
      onChange={(e) => setUserInput(e.target.value)}
      placeholder="Start typing..."
      autoFocus
    />
  );
}

import { useEffect, useRef , useState } from "react";
import {list_words} from '../assets/list_words.js';
import { listGenerator} from '../utils/listGenerator.js' ;

export default function TextDisplay({ startTimer , successWord , setSuccessWord ,wordToMatch, setWordToMatch}) {
   const iteratorRef = useRef();


useEffect(() => {
    iteratorRef.current = listGenerator(list_words);
    const first = iteratorRef.current.next();
    if (first && !first.done) {
      setWordToMatch(first.value);
    }
}, []); 


    useEffect(() =>{
        if (successWord) {
        handleNextWord()
        }
    } , [successWord])

    
  const handleNextWord = () => {
    
    const next = iteratorRef.current?.next();
    if (next && !next.done) {
        setWordToMatch( next.value);
        setSuccessWord(false);
        
    } else {
      console.log("finish all word");
      setSuccessWord(false);
    }
  };
    return(
    <div>
    <p>{ wordToMatch}</p>
    </div>
    )
}

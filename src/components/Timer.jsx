import { useEffect, useState } from "react";

export default function Timer({ startTimer,setTimerOn, stopIn , numMatching }) {
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (!startTimer) return;

    const interval = setInterval(() => {
      setTime((t) => {
        if (t >= stopIn) {
          clearInterval(interval);
          alert(`muching ${numMatching.current} in ${stopIn} secends`)                  
          setTimerOn(false)

          return stopIn; 
        }
        return t + 1;
      });
    }, 1000);

    return () => clearInterval(interval); 
  }, [startTimer]);

  return <p> Timer: {time}s</p>;
}


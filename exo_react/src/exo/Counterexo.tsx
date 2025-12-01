import { useState, useEffect } from "react";

export function CounterExo() {
  const [count, setCounter]= useState(0);
  const [seconds, setSeconds] = useState(0);
  const [minutes, setMinutes] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((prev) => {
        if (prev >= 59) {
          setMinutes((m) => m + 1);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);



  return (
    <div>
      <div>
        <h2>Compteur : {count}</h2>
        <button onClick={() => setCounter(count + 1)}>+</button>
      </div>
        
      <p>
        Timer : {minutes} min {seconds} s
      </p>
    </div>
  );
}

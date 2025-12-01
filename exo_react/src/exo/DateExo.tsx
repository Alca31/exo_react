import { useEffect, useState } from "react";

export function dateExo()
{
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <h2>Date et heure actuelles :</h2>
      <p>{currentDate.toLocaleString()}</p>
    </div>
  );
}
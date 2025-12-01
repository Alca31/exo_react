import { useState } from "react";

let apiCallCountWithoutEffect = 0; // variable globale pour compter

export function WithoutEffect() {
  const [data, setData] = useState<string | null>(null);

  // ⚠️ ON FAIT UNE "APPEL API" DIRECTEMENT DANS LE RENDU
  apiCallCountWithoutEffect++;

  // on simule la réponse de l'API + on met à jour le state
  setData("Donnée reçue");
  console.log(data);

  return (
    <div style={{ border: "2px solid red", padding: "1rem", marginBottom: "1rem" }}>
      <h2>Sans useEffect (⚠️ mauvais)</h2>
      <p>Valeur : {data}</p>
      <p>Nombre d'appels "API" : {apiCallCountWithoutEffect}</p>
    </div>
  );
}

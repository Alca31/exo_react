import { useState } from "react";

// 1️⃣ On définit le type des props
type ArreactProps = {
  appFcn: 
  {
    [key: string]: () => any; // dictionnaire "nom" → composant
  };
};

export function Arreact({ appFcn }: ArreactProps) {
  const [currentKey, setCurrentKey] = useState<string | null>(null);

  const keys = Object.keys(appFcn);
  const CurrentComponent = currentKey ? appFcn[currentKey] : null;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        height: "100vh",
        padding: "1rem",
        boxSizing: "border-box",
      }}
    >
      {/* Liste des exos en haut */}
      <div
        style={{
          maxHeight: "200px",
          overflowY: "auto",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "0.5rem",
        }}
      >
        <h2>Liste des exercices</h2>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {keys.map((keyFcn) => {
            const isActive = keyFcn === currentKey;
            return (
              <li key={keyFcn} style={{ marginBottom: "0.5rem" }}>
                <button
                  type="button"
                  onClick={() =>
                    setCurrentKey((prev) => (prev === keyFcn ? null : keyFcn))
                  }
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "0.5rem 0.75rem",
                    borderRadius: "6px",
                    border: isActive
                      ? "2px solid #2563eb"
                      : "1px solid #ccc",
                    backgroundColor: isActive ? "#dbeafe" : "#f9fafb",
                    cursor: "pointer",
                    fontWeight: isActive ? "bold" : "normal",
                  }}
                >
                  {keyFcn}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Zone d'affichage de l'exercice en bas */}
      <div
        style={{
          flex: 1,
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "1rem",
          overflowY: "auto",
        }}
      >
        {CurrentComponent ? (
          <CurrentComponent />
        ) : (
          <p>Sélectionne un exercice dans la liste ci-dessus.</p>
        )}
      </div>
    </div>
  );
}







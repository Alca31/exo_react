export function arrExo() {
    const eleves = ["Mathieu", "Arnaud", "Cléo", "François"];
    const elevesElements = eleves.map(eleve => <li>{eleve}</li>);
    const notes = [20, 10, 11, 7, 13];
    const average = notes.reduce((sum, note) => sum + note) / notes.length;
    const school = [
        { name: "Massinissa", grade: "4eme" },
        { name: "Arnaud", grade: "3eme" },
        { name: "Cléo", grade: "3eme" },
        { name: "Louis", grade: "6eme" },
    ];
    const studentsElements = school.map(student =>
        <li>{student.name} est en {student.grade} </li>
    );
    return (
        <>
            <div>
                <h1>exo 1.1: La liste des élèves</h1>
                <ul>
                    {elevesElements}
                </ul>
            </div>
            <div>
                <h1>exo 1.2: La moyenne de Maxime </h1>
                <h2>Notes :</h2>
                <ul>
                    {notes.map(note => <li>{note} / 20</li>)}
                </ul>
                <p>Moyenne générale : {average} </p>
            </div>
            <div>
                <h1>exo 1.2: La moyenne de Maxime </h1>
                <h2>Notes :</h2>
                <ul>
                    {notes.map(note => <li>{note} / 20</li>)}
                </ul>
                <p>Moyenne générale : {average} </p>
            </div>
            <div>
                <h1>exo 1.3: les étudiants de l'école</h1>
                {studentsElements}
            </div>
        </>
    );
}
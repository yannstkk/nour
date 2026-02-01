let studentToUpdate = null;

const displayMessage = msg => document.getElementById('content').textContent = msg;
const setup = async () => {
    document.getElementById('ajouter-btn').style.display = "inline-block";

    //Vide les champs du formulaire
    document.getElementById('name').value = '';
    document.getElementById('firstNames').value = '';
    document.getElementById('studentNumber').value = '';
    document.getElementById('studentNumber').disabled = false;

    //Vide le tableau HTML qui affiche la liste des étudiants
    const taskTable = document.getElementById('table-body');
    taskTable.textContent = '';

    //Prépare la requête GET pour récupérer tous les étudiants 
    const requestOptions = {
        method: 'GET'
    };
    const response = await fetch('/studentrest', requestOptions);
    const allStudents = await response.json();

    //Affiche chaque étudiant dans le tableau 
    allStudents.forEach(student => taskTable.appendChild(buildStudentElement(student)));

    //Gère l'ajout d'un nouvel étudiant 
    const buttonCreate = document.getElementById('ajouter-btn');
    buttonCreate.onclick = async () => {
        const name = document.getElementById('name').value;
        const firstNames = document.getElementById('firstNames').value;
        const studentNumber = document.getElementById('studentNumber').value;

        const newStudent = {name, firstNames, studentNumber};
        //Vérifie que le champs n'est pas vide 
        if(name === ''){
            displayMessage('Le champ nom est obligatoire');
            return;
        }

        //Vérifie que le numéro étudiant est unique 
        if(allStudents.find(student => student.studentNumber === studentNumber)){
            displayMessage('Le numéro étudiant doit être unique');
            return;
        }

        //Envoie la requête POST pour créer l'étudiant 
        const requestOptions = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newStudent)
        };
        const response = await fetch('/studentrest', requestOptions);
        displayMessage("Ajout de l'étudiant efféctué");
        setup();
    };

    //Gère le bouton "Vider" qui réinitialise le formulaire
    const buttonVider = document.getElementById('vider');
    buttonVider.onclick = () => {
        setup();
    }

    //Gère le bouton "Mise à jour" d'un étudiant existant 
    const buttonMaj = document.getElementById('maj');
    buttonMaj.onclick = async () => {
        const name = document.getElementById('name').value;
        const firstNames = document.getElementById('firstNames').value;
        const updatedStudent = {name, firstNames};

        const requestOptions = {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedStudent)
        };
        const response = await fetch(`/studentrest/${studentToUpdate}`, requestOptions);
        displayMessage("Mise à jour de l'étudiant efféctué");

        //Réactive le champ studentNumber 
        document.getElementById('studentNumber').disabled = false;
        studentToUpdate = null;
        setup();
    }
    //Cache le bouton de mise à jour au chargement 
    document.getElementById('maj').style.display = "none";
}

const buildStudentElement = student => {
    const studentElement = document.createElement('tr');
    studentElement.appendChild(buildTD(student.name, 'name'));
    studentElement.appendChild(buildTD(student.firstNames, 'firstNames'));
    studentElement.appendChild(buildTD(student.studentNumber, 'studentNumber'));

    //Ajoute le bouton "Supprimer" 
    const deleteButton= document.createElement('button');
    deleteButton.className = "delete-button";
    deleteButton.textContent = '🗑️';

    deleteButton.onclick = async () => {
        const requestOptions = {
            method: 'DELETE'
        };
        const response = await fetch(`/studentrest/${student._id}`, requestOptions);
        displayMessage("Suppression de l'étudiant efféctué");
        setup();
    };
    studentElement.appendChild(buildButton(deleteButton, 'delete'));

    //Ajoute le bouton "Mettre à jour"
    const updateButton = document.createElement('button');
    updateButton.className = "update-button";
    updateButton.textContent = '🔄';
    updateButton.onclick = async () => {
        //Pré-remplit les champs avec les infos de l'étudiant 
        document.getElementById('ajouter-btn').style.display = "none";
        document.getElementById('maj').style.display = "inline-block";
        document.getElementById('name').value = student.name;
        document.getElementById('firstNames').value = student.firstNames;
        document.getElementById('studentNumber').value = student.studentNumber;
        document.getElementById('studentNumber').disabled = true;

        studentToUpdate = student._id;//Sauvefgarde l'ID pour la mise à jour 
    }
    studentElement.appendChild(buildButton(updateButton, 'update'));

    return studentElement;
}

const buildTD = (content, className) => {
    const TDelement = document.createElement('td');
    TDelement.textContent = content;
    TDelement.className = className;
    return TDelement;
}

const buildButton = (button, className) => {
    const buttonElement = document.createElement('td');
    buttonElement.appendChild(button);
    buttonElement.className = className;
    return buttonElement;
}

setup();

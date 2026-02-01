const displayMessage = msg => {
    document.getElementById('content').textContent = msg;
};

let currentFilter = null;

const refreshList = async (filterFn) => {
    const requestOptions = { 
        method: 'GET' 
    };

    const responseStudents = await fetch('/studentrest', requestOptions);
    const allStudents = await responseStudents.json();

    const responseGroups = await fetch('/grouprest', requestOptions);
    const allGroups = await responseGroups.json();

    const taskTable = document.getElementById('table-body');
    taskTable.textContent = '';

    const studentsToDisplay = filterFn(allStudents, allGroups);

    for (const student of studentsToDisplay) {
        const studentElement = await buildStudentElement(student);
        taskTable.appendChild(studentElement);
    }
};

const filterAucunGroupe = (allStudents, allGroups) => {
    return allStudents.filter(student => 
        !allGroups.some(group => group.student === student._id)
    );
};

const filterGroupe = (groupNumber) => {
    return (allStudents, allGroups) => {
        const groupAssociations = allGroups.filter(group => group.numberGroup === groupNumber);
        return allStudents.filter(student =>
            groupAssociations.some(group => group.student === student._id)
        );
    };
};

const setup = () => {
    const aucunGroup = document.getElementById('aucunGroup');
    aucunGroup.onclick = async () => {
        currentFilter = filterAucunGroupe;
        await refreshList(currentFilter);
    };

    for (let i = 1; i <= 6; i++) {
        const groupButton = document.getElementById(`group${i}`);
        if (groupButton) {
            groupButton.onclick = async () => {
                currentFilter = filterGroupe(i);
                await refreshList(currentFilter);
            };
        }
    }
};

const buildStudentElement = async student => {
    const studentElement = document.createElement('tr');
    studentElement.appendChild(buildTD(student.name, 'name'));
    studentElement.appendChild(buildTD(student.firstNames, 'firstNames'));
    studentElement.appendChild(buildTD(student.studentNumber, 'studentNumber'));

    const inGroup = await isInGroup(student);
    if (!inGroup) {
        const groupButtons = [];
        for (let i = 1; i <= 6; i++) {
            const button = document.createElement('button');
            button.className = 'add-group';
            button.id = `add-group-${i}-${student._id}`;
            button.textContent = `${i}`;
            groupButtons.push(button);
        }
        groupButtons.forEach(button => {
            button.onclick = async () => {
                const studentId = student._id;
                const numberGroup = parseInt(button.textContent);
                const groupData = { student: studentId, numberGroup: numberGroup };
                const requestOptions = {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(groupData)
                };
                await fetch(`/grouprest`, requestOptions);
                displayMessage("Ajout de l'étudiant au groupe");
                await refreshList(currentFilter);
            };
        });
        studentElement.appendChild(buildButtonsGroup(groupButtons));
    } else {
        const deleteButton = document.createElement('button');
        deleteButton.className = "delete-button";
        deleteButton.textContent = '🗑️';

        const requestOptions = { 
            method: 'GET' 
        };
        const responseGroup = await fetch('/grouprest', requestOptions);
        const allGroups = await responseGroup.json();
        const groupStudent = allGroups.find(group => group.student === student._id);

        deleteButton.onclick = async () => {
            const requestOptions = { 
                method: 'DELETE' 
            };
            await fetch(`/grouprest/${groupStudent._id}`, requestOptions);
            displayMessage("Suppression de l'étudiant du groupe");
            await refreshList(currentFilter);
        };

        studentElement.appendChild(buildButton(deleteButton, 'delete'));
    }
    return studentElement;
};

const buildTD = (content, className) => {
    const tdElement = document.createElement('td');
    tdElement.textContent = content;
    tdElement.className = className;
    return tdElement;
};

const buildButton = (button, className) => {
    const buttonElement = document.createElement('td');
    buttonElement.className = className;
    buttonElement.appendChild(button);
    return buttonElement;
};

const buildButtonsGroup = (buttons) => {
    const buttonsElement = document.createElement('td');
    buttons.forEach(button => buttonsElement.appendChild(button));
    buttonsElement.className = 'buttons';
    return buttonsElement;
};

const isInGroup = async student => {
    const requestOptions = { method: 'GET' };
    const responseGroup = await fetch('/grouprest', requestOptions);
    const allGroups = await responseGroup.json();
    return allGroups.some(group => group.student === student._id);
};

setup();
currentFilter = filterAucunGroupe;
refreshList(currentFilter);

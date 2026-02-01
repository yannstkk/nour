import { updateChart } from "./myChart.js";
document.addEventListener('DOMContentLoaded', () => {
    const socket = io();
    const adminError = document.getElementById('admin-error'); // Element pour afficher le message d'erreur
    const voteContainer = document.getElementById('vote-container'); // Conteneur pour les éléments de vote
    const voteResults = document.getElementById("vote-results");// Section pour les résultats du vote
    const voteTitle = document.getElementById("vote-title");// Titre du vote
    const chartCanvas = document.getElementById('myChart');// Canvas pour le graphique
    const totalVoters = document.getElementById('total-voters');// Element pour afficher le nombre total de votants 
    const connectedVoters = document.getElementById('connected-voters'); // Element pour afficher le nombre de votants connectés
    const startVoteButton = document.getElementById('start-vote'); // Bouton pour démarrer/arrêter le vote
    const voteReceivedCount = document.getElementById('vote-received-count'); // element pour afficher le nombre de votes reçus
    const newVoterMessage = document.getElementById('new-voter-message');// message pour afficher les nouveaux votants 



    // Masquer le graphe avant le demarrage du vote
    voteResults.style.display = "none";
    voteTitle.style.display = "none";
    chartCanvas.style.display = "none";

    socket.on("connect", () => {
        console.log("Connecté au serveur en tant qu'admin");
        socket.emit("admin-join");
    });

    socket.on("admin-refused", () => {
        adminError.style.display = "block";
        voteContainer.classList.add("hidden");
        voteResults.style.display = "none"; // Masquer la section vote-results
        voteTitle.style.display = "none";
        chartCanvas.style.display = "none";
    });

    // Element déclenche lorcequ'un vot est reçu 
    socket.on("vote-received", ({ voterId, voteType, previousVote }) => {
        if(previousVote && voteCounts[previousVote] > 0){
            // Si le votant avait déjà voté et que le nombre de votes pour son précédent choix est > 0, 
            // on diminue son ancien vote pour éviter les doublons 
            voteCounts[previousVote]--;// Retire un vote de l'ancienne catégorie 
        }
        voteCounts[voteType]++; // Ajoute 1 au compteur du vote actuel 
        updateChart(voteCounts); // Met à jour le graphique des votes avec les nouvelles valeurs 
        

        // Calculer le nombre total de votes enregistrés en additionnant tous les types de votes 
        const totalVotes = voteCounts.pour + voteCounts.contre + voteCounts.nppv + voteCounts.abstention;

        document.getElementById("vote-received-count").textContent = totalVotes;
    });

    startVoteButton.addEventListener("click", () => {
        // Récupère le texte de la question du vote depuis l input , on enlève les espace avant et apres le texte avec trim()
        const voteText = document.getElementById("vote-question").value.trim();

        //Vérifie si le champs du texte est vide 
        if (voteText === "") {
            alert("Veuillez entrer un texte de vote.");
            return;
        }

        // Vérifie si le texte du bouton est "Démarrer le vote"
        // Cela signifie qu'aucun vote ,'est en cours et qu'on doit en démarrer un 
        if (startVoteButton.textContent === "Démarrer le vote") {
            // Envoie un evenement "start-vote" au serveur avec le texte du vote 
            socket.emit("start-vote", voteText);

        } else { // si le bouton est "clore le vote" , cela  signifie que le vote est en coirs et qu'on veut le terminer 
            // Informer le server que le vote doit etre arrêté
            socket.emit("end-vote");

            // Envoie un évenement "show-results" pour informer les votants d'afficher le graphe 
            socket.emit("show-results");

            // Change le texte du bouton pour qu'on puisse relancer un nouveau vote 
            startVoteButton.textContent = "Démarrer le vote";
        }
    });

    socket.on("voteStatus", (isOpen, voteText) => {
        console.log("Réception de l'état du vote :", isOpen, "Texte du vote :", voteText);
        if (isOpen) {
            console.log("Le vote est maintenant ouvert.");
            voteResults.style.display = "block";
            voteTitle.textContent = `Résultats pour "${voteText}"`;
            voteTitle.style.display = "block";
            chartCanvas.style.display = "block";
            startVoteButton.textContent = "Clore le vote";

            // Réinitialiser le graphique au début du vote 
            updateChart({pour: 0, contre: 0, nppv: 0, abstention: 0});
        } else {
            console.log("Le vote est maintenant fermé.");

            if(voteChart){
                voteChart.destroy();
                voteChart = null;
            }

            startVoteButton.textContent = "Démarrer le vote";
        }
    });

    socket.on("vote-update", (votes) => {
        console.log("Mise à jour des votes :", votes);
        window.updateChart(votes);
        
    });

    socket.on("total-votes", (totalVotes) => {
        
        if(totalVotes){
            totalVoters.textContent = totalVotes;
        }
    }); 
    socket.on("update-voters", ({ total, connected }) => {
        totalVoters.textContent = total;
        connectedVoters.textContent = connected;
    });

    socket.on("new-voter", (voterId) => {
        const newVoterMessage = document.getElementById("new-voter-message");

        if (!newVoterMessage) {
            console.error("L'élément #new-voter-message est introuvable !");
            return;
        }
        console.log(`Nouvel ID de votant reçu : ${voterId}`);
        newVoterMessage.textContent = `Nouveau votant : ${voterId}`;
    });

    socket.on("voter-left", (voterId) => {
        console.log(`Votant ${voterId} a quitté.`);
        newVoterMessage.textContent = `Votant ${voterId} a quitté.`;
    });

    socket.on("total-votes-received", (totalVotesReceived) => {
       document.getElementById("vote-received-count").textContent = totalVotesReceived; 
    });
});



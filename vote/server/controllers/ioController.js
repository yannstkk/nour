import { Server } from 'socket.io';

export default class IOController {
    #io;
    #clients ;
    #adminSocket = null;
    #votes;
    #usersVoted; // Stocket les utilisateurs ayant voté 
    #isVotingOpen = false; // Nouvel etat pour suivre l'ouverture du vote 
    #voteQuestion;
    
    constructor(server){
        this.#io = new Server(server);
        this.#clients = new Map();
        this.#votes = { pour: 0, contre: 0, nppv: 0, abstention: 0};
        this.#usersVoted = {}; //stocker les ids des votants
        
        //Gere les connexions des clients 
        this.#io.on('connection', (socket) => this.registerSocket(socket));
    }

    registerSocket(socket){
        if(!this.#clients.has(socket.id)){
            this.#clients.set(socket.id, socket);
        }
        this.setupListeners(socket); 

        this.updateVotersCount();

        setTimeout(() => {
            if(!this.#adminSocket || socket.id !== this.#adminSocket.id){
                this.#io.emit("new-voter", socket.id);
            }
        }, 100);
        socket.emit("voteStatus", this.#isVotingOpen, this.#voteQuestion);
    }

    setupListeners(socket){
        socket.on('admin-join', () => this.handleAdminConnection(socket));
        socket.on('vote-cast', (voteType) => this.handleVote(socket,voteType));
        socket.on('disconnect', () => this.leave(socket));// Gere la déconnexion 
        socket.on('start-vote', (voteText) => this.handleStartVote(socket, voteText));
        socket.on('end-vote', () => this.handleEndVote(socket));

        socket.on('show-results', () => {
                this.#io.emit("vote-ended", { 
                votes: this.#votes, 
                question: this.#voteQuestion 
            });
        });
    
    }

    leave(socket) {
        console.log(`Déconnexion de l'utilisateur : ${socket.id}`);
        this.#clients.delete(socket.id);

        // Si l'admin quitte, on libère la place 
        if (this.#adminSocket === socket) {
            console.log("L'administrateur a quitté, fermeture automatque du vote.");
            this.#adminSocket = null;
            this.#isVotingOpen = false;
            this.#io.emit("voteStatus", this.#isVotingOpen, "");
        }
        if(socket.id !== this.#adminSocket?.id){
            this.#io.emit("voter-left", socket.id);     
        }
        this.updateVotersCount();
    }

    handleAdminConnection(socket) {
        if (this.#adminSocket) {
            console.log(`Connexion refusée pour ${socket.id}, un admin est déjà connecté.`);
            socket.emit("admin-refused");
            socket.disconnect();
            return;
        }
        console.log(`Nouvel administrateur connecté : ${socket.id}`);
        this.#adminSocket = socket;
        this.#clients.set(socket.id, socket); 

        socket.emit("vote-update", this.#votes);
        socket.emit("voteStatus", this.#isVotingOpen, this.#voteQuestion);
        this.updateVotersCount();
    }

    handleStartVote(socket, voteText) {
        if (socket !== this.#adminSocket) {
            console.log(`Accès refusé : ${socket.id} tente d'ouvrir un vote sans être admin.`);
            socket.emit("vote-error", "Seul l'administrateur peut ouvrir le vote.");
            return;
        }

        if (!voteText || voteText.trim() === "") {
            console.log("Erreur : texte du vote vide !");
            socket.emit("vote-error", "Le texte du vote ne peut pas être vide.");
            return;
        }

        this.#votes = { pour: 0, contre: 0, nppv: 0, abstention: 0};
        this.#usersVoted = {};

        console.log("Le vote est maintenant ouvert avec la question : ", voteText);

        this.#isVotingOpen = true;
        this.#voteQuestion = voteText;


        this.#io.emit("voteStatus", this.#isVotingOpen, this.#voteQuestion);
        this.#io.emit("vote-started", this.#voteQuestion);
        
        this.#io.emit("reset-vote");
        this.#io.emit("vote-update", this.#votes);
        this.updateVoteCount();
    }

    handleEndVote(socket) {
        if(socket !== this.#adminSocket) {
            console.log(`Accès refusé : ${socket.id} tente de fermer un vote sans être admin.`);
            socket.emit("vote-error", "Seul l'administrateur peut fermer le vote.");
            return;
        }
    
        this.#isVotingOpen = false;
        console.log("Le vote est maintenant fermé !");
    
        this.#io.emit("vote-ended", { 
            question: this.#voteQuestion, 
            votes: this.#votes 
        });
    
        this.#io.emit("voteStatus", this.#isVotingOpen, "");
        this.#usersVoted = {};
    }
    

    handleVote(socket, voteType){

        if(!this.#isVotingOpen) {
            socket.emit("vote-error", "Le vote n'est pas encore ouvert.");
            return;
        }

        let previousVote = null;
        if(this.#usersVoted[socket.id]){
            previousVote = this.#usersVoted[socket.id];
            if(previousVote && this.#votes.hasOwnProperty(previousVote)){
                this.#votes[previousVote]--;
            }
        }
        this.#usersVoted[socket.id] = voteType;
        this.#votes[voteType] ++;
        
        const totalVotesReceived = Object.keys(this.#usersVoted).length;
        this.#io.emit("total-votes-received", totalVotesReceived);

        this.#io.emit("vote-received", {voterId: socket.id, voteType, previousVote});
        this.#io.emit("vote-update", this.#votes);
    }

    updateVoteCount() {
        const totalVotes = this.#usersVoted.size;
        this.#io.emit("total-votes", totalVotes);
    }

    updateVotersCount() {
        const totalVoters = this.#clients.size - (this.#adminSocket ? 1 : 0); 

        this.#io.emit("update-voters", { total: totalVoters, connected: this.#clients.size - (this.#adminSocket ? 1 : 0) });
    }
}
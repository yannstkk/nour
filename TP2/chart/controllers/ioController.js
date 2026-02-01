export default class IOController {
    #io;
    #clients;
    #timers;

    constructor(io){
        this.#io = io;
        this.#clients = new Map();
        this.#timers = new Map();
    }

    registerSocket(socket) {
        console.log(`new connecion with id ${socket.id}`);
        this.setupListeners(socket);

        socket.emit('ping');
    }

    setupListeners(socket){
        socket.on('pong', user => this.greatings(socket, user.name));
        socket.on('disconnect', () => this.leave(socket));
    }

    //Vesion 1 : Pour la diffusion d'un nombre pour chaque client 
    /*
    Cette version utilise un timer individuel pour chaque client 
    Chaque client reçoit un nombre unique généré aléatoirement
    */
    greatings(socket, userName){
        socket.emit('ping');
        console.log(`pong received from ${userName} (id : ${socket.id})`);
        this.#clients.set(socket.id, userName);
        const timer = setInterval(() => {
            const number = Math.floor(Math.random()*(8-2+1))+2;
            socket.emit('nouveau', number);
            console.log(`envoie du nombre ${number} au socket d'id ${socket.id}`);
        }, 2000);
        this.#timers.set(socket.id, timer);
    }

    //Vesrion 2 : Pour la diffusion du meme nombre pour tous les clients
    /*
    Cette version utilise un timer global partagé par tous les clients 
    Tous les clients reçoivent le même nombre au même moment 
    */ 
    /*greatings(socket, userName){
        socket.emit('ping');
        console.log(`pong received from ${userName} (id : ${socket.id})`);
        this.#clients.set(socket.id, userName);
        if(!this.#timers.has('global')){
            const timer = setInterval(() => {
                const number = Math.floor(Math.random()*(8-2+1))+2;
                this.#io.emit('nouveau', number);
                console.log(`envoie du nombre ${number} à tous les clients connectés`);
            }, 2000);
            this.#timers.set('global', timer);
        }
    }*/

    leave(socket) {
        const userName = this.#clients.get(socket.id)|| 'unknown';
        console.log(`disconnection from ${socket.id} (user : ${userName})`);
        this.#clients.delete(socket.id);

        clearInterval(this.#timers.get(socket.id));
        this.#timers.delete(socket.id);
    }
}
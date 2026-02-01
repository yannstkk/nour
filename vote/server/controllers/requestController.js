import fs from 'fs/promises';
import { getContentTypeFrom} from '../scripts/contentTypeUtil.js';

const BASE = 'http://localhost/';

export default class RequestController{
    #request;
    #response;
    #url;

    constructor(request, response) {
        this.#request = request;
        this.#response = response;
        this.#url = new URL(this.request.url, BASE ).pathname;
    }

    get response(){
        return this.#response;
    }

    get request() {
        return this.#request;
    }

    get url() {
        return this.#url;
    }
    /**
     * Gere les requetes et envoie le fichier demandé 
     */
    async handleRequest() {
        try {
            let filePath ;

            //Gestion de /about 
            if(this.url === "/about"){
                filePath = "./public/about.html";
            }
            if (this.url.startsWith("/style/")) {
                filePath = `./public${this.url}`;
            }
            
            if(this.url === "/"){
                filePath = "./public/index.html"; // Page d'accueil par défaut 
            }
            else if (!this.url.includes('.')) {
                filePath = `./public${this.url}.html`; // Ajout automatique de l'extension .html
            }
            else {
                filePath = `./public${this.url}`;
            }

            this.#response.setHeader("Content-Type", getContentTypeFrom(filePath));

            //Lecture et envoi du fichier demandé 
            const data = await fs.readFile(filePath);
            this.#response.statusCode = 200;
            this.#response.write(data);
        } catch (err) {
            this.#response.statusCode = 404;
            this.#response.write('Erreur 404 : Page non trouvée');
        } finally {
            this.#response.end();
        }
    }
}


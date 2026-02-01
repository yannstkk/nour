export default class ResponseBuilder{

    #request;
    #response;
    #status;
    #type;

    constructor(request, response, status, type){
        this.#request = request;
        this.#response = response;
        this.#status = status;
        this.#type = type;
    }

    get request(){
        return this.#request;
    }

    get response(){
        return this.#response;
    }

    get status(){
        return this.#status;
    }

    get type(){
        return this.#type;
    }

    prepareResponse(){
        this.response.statusCode = this.status;
        this.response.setHeader('Content-Type' , this.type);
    }

    buildResponse(){
        this.prepareResponse();
        this.buildResponse();
        this.buildFooter();
        this.response.end();
    }
}
import JsonResponseBuilder from "./JsonResponseBuilder.js";

export default class RandomJsonRespondeBuilder extends JsonResponseBuilder {

    constructor(request, response, url){
        super(request, response, url);
    }

    buildResponse() {
        const some_int = Math.floor(Math.random() * 100);

        super.prepareResponse();
        this.response.write(JSON.stringify({"randomValue" : some_int}));
    }
}
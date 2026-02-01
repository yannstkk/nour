import ResponseBuilder from "./ResponseBuilder.js";

export default class JsonResponseBuilder extends ResponseBuilder{

    #url;

    constructor(request, response, url){
        super(request, response, 200, 'application/json');
        this.#url = url;
    }

    get url(){
        return this.#url;
    }

    buildResponse(){
        const searchParams = this.url.searchParams;
        const date = new Date();
        var content = {};

        searchParams.forEach((value, key) => {
            content[key] = value;
        });
        content["date"] = date;

        super.prepareResponse();
        this.response.write(JSON.stringify(content));
    }
}
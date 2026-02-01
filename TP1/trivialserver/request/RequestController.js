import {URL} from "url";
import FirstHtmlResponseBuilder from "../response/FirstHtmlResponseBuilder.js";
import SecondHtmlResponseBuilder from "../response/SecondHtmlResponseBuilder.js";
import JsonResponseBuilder from "../response/JsonResponseBuilder.js";
import ErrorHtmlResponseBuilder from "../response/ErrorHtmlResponseBuilder.js";
import RandomJsonRespondeBuilder from "../response/RandomJsonResponseBuilder.js";
import PublicFileResponseBuilder from "../response/PublicFileResponseBuilder.js";

export default class RequestController {

    #request
    #response
    #url 

    constructor(request, response) {
        this.#request = request,
        this.#response = response,
        this.#url = new URL(request.url, `http://${request.headers.host}`);
    }

    get response(){
        return this.#response;
    }

    get request(){
        return this.#request;
    }

    get url(){
        return this.#url;
    }

    handleRequest(){
        this.buildResponse();
    }

    buildResponse(){
        if(this.#url.pathname == '/first'){
            new FirstHtmlResponseBuilder(this.request, this.response).buildResponse();
        }
        else if(this.#url.pathname == '/second'){
            new SecondHtmlResponseBuilder(this.request, this.response).buildResponse();
        }
        else if(this.#url.pathname == '/json'){
            new JsonResponseBuilder(this.request, this.response, this.url).buildResponse();
        }
        else if(this.#url.pathname == '/random'){
            new RandomJsonRespondeBuilder(this.request, this.response, this.url).buildResponse();
        }
        else if(this.#url.pathname.startsWith('/public')){
            new PublicFileResponseBuilder(this.request, this.response, this.url).buildResponse();
        }
        else {
            new ErrorHtmlResponseBuilder(this.request, this.response, this.url).buildResponse();
        }
        this.response.end();
    }

}
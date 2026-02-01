import HtmlResponseBuilder from "./HtmlResponseBuilder.js";

export default class ErrorHtmlResponseBuilder extends HtmlResponseBuilder{

    #url; 

    constructor(request, response, url){
        super(request, response, 404);
        this.#url = url;
    }

    get url(){
        return this.#url;
    }

    buildResponse(){
        super.prepareResponse();
        this.response.write('<h1>Error '+this.status+' : page  <font color="blue">'+this.url.pathname+'</font> not found ❌</h1>');
        super.buildFooter();
    }
}
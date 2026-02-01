import ResponseBuilder from "./ResponseBuilder.js";

export default class HtmlResponseBuilder extends ResponseBuilder{

    constructor(request, response, status){
        super(request, response, status, 'text/html');
    }

    prepareResponse(){
        super.prepareResponse();
        this.response.write(`
        <!DOCTYPE html>
        <html>
        <head>
           <meta charset="utf-8">
           <title>TP1 JSFS</title>
           <link rel="icon" href="/public/favicon.ico" type="image/x-icon">
           </head>
        <body>
        `);
    }

    buildFooter(){
        this.response.write(`<footer> ${new Date()} </footer>
                             </body> </html>`);
    }
}
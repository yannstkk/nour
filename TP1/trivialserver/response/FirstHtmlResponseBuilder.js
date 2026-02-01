import HtmlResponseBuilder from "./HtmlResponseBuilder.js";

export default class FirstHtmlResponseBuilder extends HtmlResponseBuilder{

    constructor(request, response) {
        super(request, response, 200);
    }

    buildResponse(){
        super.prepareResponse();
        this.response.write(`
            <!DOCTYPE html>
            <html>
                <head>
                    <meta charset="utf-8">
                    <title> First Page</title>
                    <link href="./public/style/style.css" rel="stylesheet" type="text/css">
                </head>
                <body> 
                    <h1>Welcome to the first page 👋</h1>
                </body>
            </html>
        `);


        super.buildFooter();
    }
}
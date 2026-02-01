import HtmlResponseBuilder from "./HtmlResponseBuilder.js";

export default class SecondHtmlResponseBuilder extends HtmlResponseBuilder{
    constructor(request, response){
        super(request, response,200);
    }

    buildResponse(){
        super.prepareResponse();
        this.response.write(`
            <!DOCTYPE html>
            <html>
                <head>
                    <meta charset="utf-8">
                    <title>Second page</title>
                    <link href="./public/style/style.css" rel="stylesheet" type="text/css"></link>
                </head>
                <body>
                    <h1>Welcome to the second page 👋</h1>
                    <img src="./public/img/timoleon_oceanie.jpg" alt="timoleon bien sur"></img>
                </body>
            </html>
            
            
        `);
        super.buildFooter();
    }
}
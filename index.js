/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/

import { createRequire } from "node:module";
const require = createRequire(import.meta.url);

var qr = require("qr-image");



import { writeFile } from "node:fs";

import inquirer from 'inquirer';

inquirer.prompt([
    {
        type: "input",
        name: "URL",
        message: "Enter Your URL"
    }
]).then((answers) => {
    // console.log(answers);
    var qr_png = qr.image(answers.URL, { type: 'png' });
    qr_png.pipe(require('fs').createWriteStream("github.png"));
    // var png_string = qr.imageSync('I love QR!', { type: 'png' });


    writeFile("url.txt", answers.URL, "utf8", (err) => {
        if (err) throw err;
    
        console.log("The file has been saved");
    })
}).catch((err) => {
    if (err.isTtyError)
        console.log("promt couldn't be rendered in the current environment");
    else
        console.log("something else went wrong");
})
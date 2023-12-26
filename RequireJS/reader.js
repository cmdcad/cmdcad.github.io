var fs = require('fs');
var path = require('path');
var text;
function reader(){
    fs.readFile(
        path.join(__dirname, 'index.html'), 'utf8',
        (err, content) => {
            if (err) throw err;
            text = content;
            console.log(text);
        } , 'utf8')
}

module.exports = reader;

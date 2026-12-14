


const fs = require('fs').promises


module.exports = (caminho) => fs.readFile(caminho, 'utf8');









/*
const fs = require('fs').promises
module.exports = (caminho, dados) => {
    fs.writeFile(caminho, dados, {flag: 'w', encoding: 'utf8'}) // Escrevendo no arquivo 
}*/

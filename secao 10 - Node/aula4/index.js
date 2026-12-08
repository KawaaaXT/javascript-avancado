const fs = require('fs').promises
const path = require('path')

 const readdir = async (rootDir) => {
    rootDir = rootDir || path.resolve(__dirname) // caminho absoluto diretorio (pasta)
    const files = await fs.readdir(rootDir) // Listando o arquivo
    walk(files,rootDir)

 }

const walk = async (files,rootDir) => {
    for(let file of files) {
        const fileFullPath = path.resolve(rootDir, file) // Caminho Completo 
        const stats = await fs.stat(fileFullPath) // Verificando a informações
        if(/\.git/g.test(fileFullPath)) continue;
        if(/node_modules/g.test(fileFullPath)) continue;
         
        if(stats.isDirectory()) {
           await readdir(fileFullPath)
            continue;
        }

        if(!/\.html$/g.test(fileFullPath)) continue;
        console.log(fileFullPath)
    }
}

readdir('C:/Users/Admin/OneDrive/Documentos/GitHub/javascript-avancado' )
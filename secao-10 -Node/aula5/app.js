const path = require('path')
const caminhoArquivo = path.resolve(__dirname, 'teste.json');
const escrever = require('./modules/escrever')
const ler = require('./modules/ler')

const lerArquivo = async (caminho) => {
   const lendoArquivo = await ler(caminho)
   renderizaDados(lendoArquivo)
}

const renderizaDados = (lendoArquivo) => {
    const array = JSON.parse(lendoArquivo)

    const foorEach = array.forEach(valor => console.log(valor))
    
    return foorEach
}

lerArquivo(caminhoArquivo)




/*
const pessoas = [
    {nome: 'Kauã', idade: 21, estado: 'Pernambuco'},
    {nome: 'Regina', idade: 24, estado: 'Pernambuco'},
    {nome: 'Leonardo', idade: 19, estado: 'Pernambuco'}
]

const json = JSON.stringify(pessoas, '', 2)
escreve(caminhoArquivo, json)
*/
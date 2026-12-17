
const express = require('express') // Importando o express

const app = express()

// CRUD : CREATE (CRIAR), READ (Ler), UPDATE (ATUALIZAR), DELETE (REMOVER)
//         POST (CRIAR)  /  GET (LER)  /  PUT (ATUALIZAR,EDITAR) / DELETE (REMOVER)
// http/meusite.com/ <- GET -> Entregue a Pagina


//   '/' A ROTA
app.get('/', (req, res) => { // GET (LER) req(REQUISIÇÃO), res(RESPOSTA)
    res.send(`
        <form action= "/" method="POST">
        Nome do Cliente: <input type="text" name="text2">
        <button>Envie o Formulario</button>

        </form>
        `)
})

app.post('/', (req, res) => {
    res.send('Recebi o formulario')
})

app.get('/contato', (req, res) => {
    res.send('Obrigado por entrar em contacto conosco')
})

app.listen(3000, () => {
    console.log('Acessar http://localhost:3000')
    console.log("Servidor executando na porta 3000")
})

const express = require('express')
const app = express();
const PORT = 3000;

app.get('/sucesso', (req, res)=>{
    res.status(200).send('requisição concluída com sucesso{200}')
})

app.get('/criar', (req, res)=>{
    res.status(201).send('recurso criado com sucesso{201}')
})


app.get('/produto/:id', (req, res)=>{
    const produtos = {1: 'Jonhatan', 2: 'Mouse', 3: 'Dildo'};
    const id = req.params.id;
    const produto = produtos[id];     
    if(produto[id]) {
        res.status(200).send(`Produto encontrado: ${produtos[id]}`);
    } else {
        res.status(404).send('Produto não encontrado{404}');
    }              

})

app.get('/naoautorizado', (req, res)=>{
    res.status(401).json({
        error: 'Acesso não autorizado',
        status: 401
    })
    })

    app.get('/autorizado', (req, res)=>{
    res.status(200).json({
        rogergay: 'sim ou nao?',
        status: 200
    })
})



app.listen(PORT,()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})
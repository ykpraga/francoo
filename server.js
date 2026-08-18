import express from 'express';
import cors from 'cors';
const app = express()
const PORT = 3000
app.use(express.json())
app.use(cors())

const user= []

app.get('/', (req,res)=>{
    const { usuario, email, senha } = req.body
    return res.status(200).json(user.usuario)
})

app.post('/cadastro', (req, res) => {
    const { usuario, email, senha } = req.body

    if (!usuario || !email || !senha) {
       return res.status(400).json({
            erro: "Preencha todos os campos!"
        })
    }

    if(senha.lenght<6){
       return res.status(400).json({
        erro:"a senha precisa ter 6 caracteres ou mais"
       })
    }
    
    const emailExiste= user.find((busca)=>busca.email===email)

    if(emailExiste){
        return res.status(409).json({
            erro:"o email já foi cadastrado"
        })
    }
    
    console.log(`Recebido, aguarde 8 segundos`)

    user.push({usuario, email, senha})

   setTimeout(() => {
        res.json({
            "mensagem": "CADASTRO COM SUCESSO",
            "PERFIL": `Usuario @${usuario} cadastrado com o email ${email}`
        });
        console.log(`O usuario cadastrado foi ${usuario}`)
    }, 8000)

})
app.listen(PORT, () => {
    console.log('servidor rodando')
})
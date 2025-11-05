import { app } from './app.js'

async function startServer(){
    await app.listen({
        port: 3333,

    })

    console.log("Server rodando na porta: 3333! 🚀")
}

startServer()
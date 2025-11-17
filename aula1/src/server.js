/*
 Tipos de importação:
 CommonJS ==> require (ex: const http = require('http'))
 ESModules ==> import/export

 Diferenciação de importação: 
 Para módulos nativos do node , coloque node:modulo_desejado. Para módulos de terceiros como o express , fastify , use apenas o nome.
*/

/*
 Stateful = aplicações que salvam informações em memória
 Stateless = aplicações que salvam informações em dispositivos externos ex: banco de dados

 JSON = JavaScript Object Notation

 Cabeçalhos (requisição/resposta) => metadados
*/

/*

Formas de comunicação com o backend:

Query Parameters : é um parâmetro nomeado , usado quando precisamos ter uma url stateful , ex: http://localhost:3333/users?userId=1&name=Gabriel. Usados para filtros, páginação , etc.. São usado para parâmetro opcionais que vão mudar a resposta. Não é uma boa prática passar dados sensíveis pelos parâmetros.

Route Params: Identificação de recurso. Ex: http://localhost:3333/users/1 . Não é uma boa prática passar dados sensíveis.

Request Body: Envio de informações de um formulário. Passam pelo protocolo https , ou seja , os dados são bem mais difíceis se serem descriptografados. 

*/



import http from 'node:http'
import { json } from './middleware/json.js'
import { routes } from './routes.js'
import { extractQueryParameters } from './utils/extract-quey-parameters.js'

const server = http.createServer(async (req , res) => {
    const { method , url } = req

    await json(req , res)

    const route = routes.find((route) => {
        return route.method == method && route.path.test(url)
    })
    
    if (route) {
        const routeParams = req.url.match(route.path)

        const { query , params } = routeParams.groups
        req.params =params

        req.query = query ? extractQueryParameters(query) : {}
        return route.handler(req , res)
    }


    return res.writeHead(404).end()
})

server.listen(3333)
console.log("🚀 Server is running on port 3333")

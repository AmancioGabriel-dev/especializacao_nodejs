import csv from 'csv-parser'
import fs from 'node:fs'
import http from 'node:http'

const results = []

const csvPath = new URL("../data/tasks.csv" , import.meta.url)
const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/task',
    method: 'POST',
    headers: {
        'Content-type': 'application/json'
    }
}
function createTask(task) {
    return new Promise((resolve, reject) => {
        const body = JSON.stringify({
            title: task.title,
            description: task.description
        })

        const requestOptions = {
            ...options,  
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(body)
            }
        }

        const req = http.request(requestOptions, (res) => {
            console.log(`Status: ${res.statusCode}`)

            res.on('data', (chunk) => {
                // API pode retornar dados
            })

            res.on('end', () => {
                resolve()
            })
        })

        req.on('error', (error) => {
            reject(error)
        })

        req.write(body)
        req.end()
    })
}

fs.createReadStream(csvPath)
.pipe(csv())
.on('data' , (data) => { 
    console.log(`Dado recebido: ${data.title}`)
    results.push(data)

})
.on('error' , (error) => {console.log(error)})
.on('end' , async () => {
    for await (const task of results) {
        await createTask(task)
        console.log(`Task: ${task.title} criada com sucesso`)
    }
})
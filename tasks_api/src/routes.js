import { randomUUID } from "node:crypto"
import { Database } from "./database.js"
import { buildRoutePath } from "./utils/build-route-path.js"

let date = new Date()
const database = new Database()

export const routes = [
    {
        method: 'POST',
        path: buildRoutePath('/task'),
        handler: (req , res) => {
            const { title , description } = req.body

            const task = {
                id: randomUUID(),
                title: title,
                description: description,
                completed_at: null,
                created_at: date,
                updated_at: date
            }

            database.insert('tasks' , task)
            return res.writeHead(201).end()
        }
    },
    {
        method: 'GET',
        path: buildRoutePath('/task'),
        handler: (req , res) => {
            const { title , description } = req.query

            const search = {}

            if (title) {
                search.title = title
            }
            if (description) {
                search.description = description
            }

            const tasks = database.select('tasks', Object.keys(search).length > 0 ? search : null)

            return res.setHeader('Content-type' , 'application/json').end(JSON.stringify(tasks))
        }
    },
    {
        method: 'PUT',
        path: buildRoutePath('/task/:id'),
        handler: (req, res) => {
            const { id } = req.params
            const { title, description } = req.body

            const result = database.update('tasks', id, {
                title,
                description
            })

            if (result === null) {
                return res.writeHead(404).end(JSON.stringify({
                    error: 'Task not found'
                }))
            }

            return res.writeHead(204).end()
        }
    },
    {
        method: 'DELETE',
        path: buildRoutePath('/task/:id'),
        handler: (req, res) => {
            const { id } = req.params

            const deleted = database.delete('tasks', id)

            if (!deleted) {
                return res.writeHead(404).end(JSON.stringify({
                    error: 'Task not found'
                }))
            }

            return res.writeHead(204).end()
        }
    },
    {
        method: 'PATCH',
        path: buildRoutePath('/task/complete/:id'),
        handler: (req , res) => {
            const { status } = req.body
            const { id } = req.params
            if (status !== 'pendding' && status !== 'completed') {
                return res.writeHead(400).end()
            }
            

            const patched = database.patch('tasks' , id , status)
            if(!patched) {
                return res.writeHead(404).end(JSON.stringify({
                    error: 'Task not found'
                }))
            }
            return res.writeHead(200).end()
        }
    }
]
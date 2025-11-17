import fs from "node:fs/promises"

const databasePath = new URL('../db.json' , import.meta.url)

export class Database {
    #database = {}

    constructor() {
        fs.readFile(databasePath , 'utf8').then((data) => {
            this.#database = JSON.parse(data)
        }).catch(() => {this.#persist()})
    }      

    #persist() {
        fs.writeFile(databasePath , JSON.stringify(this.#database))
    }


    select(table , search) {
        let data = this.#database[table] ?? []
        if (search) {
            data = data.filter(row => {
                return Object.entries(search).some(([key , value]) => {
                    return row[key].toLowerCase().includes(value.toLowerCase())
                })
            })
        }

        return data
    }

    insert(table , data) {
        if(Array.isArray(this.#database[table])) {
            this.#database[table].push(data)
        } else {
            this.#database[table] = [data]
        }

        this.#persist()

        return data
    }

    find(table , id) {
        const rowIndex = this.#database[table]?.findIndex(row => row.id === id)
        return rowIndex !== undefined && rowIndex > -1 ? rowIndex : null
    }

    update(table, id, data) {
      const rowIndex = this.find(table, id)

      if (rowIndex === null) {
          return null // Indica que não encontrou
      }

      this.#database[table][rowIndex] = {
          ...this.#database[table][rowIndex],
          ...data,
          id,
          updated_at: new Date()
      }
      this.#persist()
      return this.#database[table][rowIndex]
    }

    delete(table, id) {
      const rowIndex = this.find(table, id)

      if (rowIndex === null) {
          return false
      }

      this.#database[table].splice(rowIndex, 1)
      this.#persist()
      return true
    }

    patch(table , id , data) {
        const rowIndex = this.find(table,id)
        if (rowIndex === null) {
            return false
        }
        if (this.#database[table][rowIndex].completed_at === data) {
            return false
        }

        this.#database[table][rowIndex] = {
            ...this.#database[table][rowIndex],
            id,  
            completed_at: data,
            updated_at: new Date()
        }
        this.#persist()
        return this.#database[table][rowIndex]
    }
}
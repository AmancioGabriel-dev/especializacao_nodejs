import { beforeAll, afterAll, describe, it , expect, beforeEach } from 'vitest'
import request from 'supertest'
import { app } from '../src/app.js'
import { execSync } from 'node:child_process'

// Jamais coloque um teste que dependa de outro , se isso acontecer os testes devem ser os mesmos.

describe('transactions routes' , () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })  

    beforeEach(() => {
        execSync('npm run knex migrate:rollback --all ')
        execSync('npm run knex migrate:latest')
    }) // Ideal para sempre zerar o banco na hora de fazer os testes

    it('should be able to create a new transaction', async () => {
    await request(app.server).post('/transactions').send({
        title: 'New transaction',
        amount: 5000,
        type: 'credit'
    }).expect(201)
    })

    it('should be able to list all transactions' , async () => {
        const createTransactionRespose = await request(app.server).post('/transactions').send({
        title: 'New transaction',
        amount: 5000,
        type: 'credit'
        })

        const cookies = createTransactionRespose.get('Set-Cookie')

        if (!cookies) {
            throw new Error('No cookies returned from create transaction')
        }

        const listTransactionsResponse = await request(app.server).get('/transactions').set('Cookie', cookies).expect(200)

        expect(listTransactionsResponse.body.transactions).toEqual([
            expect.objectContaining({
                title: 'New transaction',
                amount: 5000,
            })
        ])
    })


    it('should be able to list a specific transaction' , async () => {
        const createTransactionRespose = await request(app.server).post('/transactions').send({
        title: 'New transaction',
        amount: 5000,
        type: 'credit'
        })

        const cookies = createTransactionRespose.get('Set-Cookie')

        if (!cookies) {
            throw new Error('No cookies returned from create transaction')
        }

        const listTransactionsResponse = await request(app.server).get('/transactions').set('Cookie', cookies).expect(200)
        const transactionId = listTransactionsResponse.body.transaction[0].id

        const getTransactionResponse = await request(app.server).get(`/transactions/${transactionId}`).set('Cookie' , cookies).expect(200)

        expect(getTransactionResponse.body.transactions).toEqual([
            expect.objectContaining({
                title: 'New transaction',
                amount: 5000,
            })
        ])
    })    
})

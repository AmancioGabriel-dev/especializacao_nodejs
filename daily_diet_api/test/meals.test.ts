import { beforeAll, afterAll, describe, it, expect, beforeEach } from 'vitest'
import request from 'supertest'
import { app } from '../src/app.js'
import { execSync } from 'node:child_process'

describe('meals routes', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    beforeEach(() => {
        execSync('npm run knex migrate:rollback --all')
        execSync('npm run knex migrate:latest')
    })

    it('should be able to create a new user', async () => {
        await request(app.server)
            .post('/users')
            .send({
                name: 'John Doe',
                email: 'john@example.com'
            })
            .expect(201)
    })

    it('should be able to create a new meal', async () => {
        const createUserResponse = await request(app.server)
            .post('/users')
            .send({
                name: 'John Doe',
                email: 'john@example.com'
            })

        const cookies = createUserResponse.get('Set-Cookie')

        if (!cookies) {
            throw new Error('No cookies returned from create user')
        }

        await request(app.server)
            .post('/meals')
            .set('Cookie', cookies)
            .send({
                name: 'Breakfast',
                description: 'Eggs and bacon',
                in_diet: true
            })
            .expect(201)
    })

    it('should be able to list all meals', async () => {
        const createUserResponse = await request(app.server)
            .post('/users')
            .send({
                name: 'John Doe',
                email: 'john@example.com'
            })

        const cookies = createUserResponse.get('Set-Cookie')

        if (!cookies) {
            throw new Error('No cookies returned from create user')
        }

        await request(app.server)
            .post('/meals')
            .set('Cookie', cookies)
            .send({
                name: 'Breakfast',
                description: 'Eggs and bacon',
                in_diet: true
            })

        const listMealsResponse = await request(app.server)
            .get('/meals')
            .set('Cookie', cookies)
            .expect(200)

        expect(listMealsResponse.body.userMeals).toEqual([
            expect.objectContaining({
                name: 'Breakfast',
                description: 'Eggs and bacon',
                in_diet: 1
            })
        ])
    })

    it('should be able to get a specific meal', async () => {
        const createUserResponse = await request(app.server)
            .post('/users')
            .send({
                name: 'John Doe',
                email: 'john@example.com'
            })

        const cookies = createUserResponse.get('Set-Cookie')

        if (!cookies) {
            throw new Error('No cookies returned from create user')
        }

        await request(app.server)
            .post('/meals')
            .set('Cookie', cookies)
            .send({
                name: 'Breakfast',
                description: 'Eggs and bacon',
                in_diet: true
            })

        const listMealsResponse = await request(app.server)
            .get('/meals')
            .set('Cookie', cookies)
            .expect(200)

        const mealId = listMealsResponse.body.userMeals[0].id

        const getMealResponse = await request(app.server)
            .get(`/meals/${mealId}`)
            .set('Cookie', cookies)
            .expect(200)

        expect(getMealResponse.body.meal).toEqual([
            expect.objectContaining({
                name: 'Breakfast',
                description: 'Eggs and bacon',
                in_diet: 1
            })
        ])
    })

    it('should be able to update a meal', async () => {
        const createUserResponse = await request(app.server)
            .post('/users')
            .send({
                name: 'John Doe',
                email: 'john@example.com'
            })

        const cookies = createUserResponse.get('Set-Cookie')

        if (!cookies) {
            throw new Error('No cookies returned from create user')
        }

        await request(app.server)
            .post('/meals')
            .set('Cookie', cookies)
            .send({
                name: 'Breakfast',
                description: 'Eggs and bacon',
                in_diet: true
            })

        const listMealsResponse = await request(app.server)
            .get('/meals')
            .set('Cookie', cookies)
            .expect(200)

        const mealId = listMealsResponse.body.userMeals[0].id

        await request(app.server)
            .put(`/meals/${mealId}`)
            .set('Cookie', cookies)
            .send({
                name: 'Lunch',
                description: 'Chicken and rice',
                in_diet: true
            })
            .expect(200)

        const getMealResponse = await request(app.server)
            .get(`/meals/${mealId}`)
            .set('Cookie', cookies)
            .expect(200)

        expect(getMealResponse.body.meal).toEqual([
            expect.objectContaining({
                name: 'Lunch',
                description: 'Chicken and rice',
                in_diet: 1
            })
        ])
    })

    it('should be able to delete a meal', async () => {
        const createUserResponse = await request(app.server)
            .post('/users')
            .send({
                name: 'John Doe',
                email: 'john@example.com'
            })

        const cookies = createUserResponse.get('Set-Cookie')

        if (!cookies) {
            throw new Error('No cookies returned from create user')
        }

        await request(app.server)
            .post('/meals')
            .set('Cookie', cookies)
            .send({
                name: 'Breakfast',
                description: 'Eggs and bacon',
                in_diet: true
            })

        const listMealsResponse = await request(app.server)
            .get('/meals')
            .set('Cookie', cookies)
            .expect(200)

        const mealId = listMealsResponse.body.userMeals[0].id

        await request(app.server)
            .delete(`/meals/${mealId}`)
            .set('Cookie', cookies)
            .expect(200)

        const listMealsAfterDelete = await request(app.server)
            .get('/meals')
            .set('Cookie', cookies)
            .expect(200)

        expect(listMealsAfterDelete.body.userMeals).toEqual([])
    })

    it('should not be able to access meals without session', async () => {
        await request(app.server)
            .get('/meals')
            .expect(401)
    })

    it('should not be able to create a meal without session', async () => {
        await request(app.server)
            .post('/meals')
            .send({
                name: 'Breakfast',
                description: 'Eggs and bacon',
                in_diet: true
            })
            .expect(401)
    })

    it('should be able to get user metrics', async () => {
        const createUserResponse = await request(app.server)
            .post('/users')
            .send({
                name: 'John Doe',
                email: 'john@example.com'
            })

        const cookies = createUserResponse.get('Set-Cookie')

        if (!cookies) {
            throw new Error('No cookies returned from create user')
        }

        // Criar refeições de teste
        await request(app.server)
            .post('/meals')
            .set('Cookie', cookies)
            .send({
                name: 'Breakfast',
                description: 'Eggs and bacon',
                in_diet: true
            })

        await request(app.server)
            .post('/meals')
            .set('Cookie', cookies)
            .send({
                name: 'Lunch',
                description: 'Pizza',
                in_diet: false
            })

        await request(app.server)
            .post('/meals')
            .set('Cookie', cookies)
            .send({
                name: 'Dinner',
                description: 'Chicken and rice',
                in_diet: true
            })

        const metricsResponse = await request(app.server)
            .get('/users/metrics')
            .set('Cookie', cookies)
            .expect(200)

        expect(metricsResponse.body.metrics).toEqual({
            totalMeals: 3,
            totalInDiet: 2,
            totalOutOfDiet: 1,
            bestSequence: 1
        })
    })

    it('should calculate best sequence correctly', async () => {
        const createUserResponse = await request(app.server)
            .post('/users')
            .send({
                name: 'John Doe',
                email: 'john@example.com'
            })

        const cookies = createUserResponse.get('Set-Cookie')

        if (!cookies) {
            throw new Error('No cookies returned from create user')
        }

        // Criar sequência de refeições: in, in, in, out, in, in, out, in
        const meals = [
            { name: 'Meal 1', description: 'Healthy', in_diet: true },
            { name: 'Meal 2', description: 'Healthy', in_diet: true },
            { name: 'Meal 3', description: 'Healthy', in_diet: true },
            { name: 'Meal 4', description: 'Unhealthy', in_diet: false },
            { name: 'Meal 5', description: 'Healthy', in_diet: true },
            { name: 'Meal 6', description: 'Healthy', in_diet: true },
            { name: 'Meal 7', description: 'Unhealthy', in_diet: false },
            { name: 'Meal 8', description: 'Healthy', in_diet: true }
        ]

        for (const meal of meals) {
            await request(app.server)
                .post('/meals')
                .set('Cookie', cookies)
                .send(meal)
        }

        const metricsResponse = await request(app.server)
            .get('/users/metrics')
            .set('Cookie', cookies)
            .expect(200)

        expect(metricsResponse.body.metrics).toEqual({
            totalMeals: 8,
            totalInDiet: 6,
            totalOutOfDiet: 2,
            bestSequence: 3 // A melhor sequência é de 3 refeições seguidas dentro da dieta
        })
    })

    it('should not be able to get metrics without session', async () => {
        await request(app.server)
            .get('/users/metrics')
            .expect(401)
    })
})

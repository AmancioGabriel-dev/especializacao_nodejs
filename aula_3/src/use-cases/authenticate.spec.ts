import { expect , describe , it, beforeEach } from 'vitest'
import { InMemoryUsersRepository } from '@/repositories/in-memory/in-memory-users-repository.js'
import { AuthenticateUseCase } from './authenticate.js'
import { hash } from 'bcryptjs'
import { InvalidCredentials } from './errors/invalid-credentials.js'

let usersRepository: InMemoryUsersRepository
let authenticateUseCase: AuthenticateUseCase

describe('Authenticate Use Case' , () => {
    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository()
        authenticateUseCase = new AuthenticateUseCase(usersRepository)
    })

    it('should be able to authenticate', async () => {
        await usersRepository.create({
            name: 'John Due',
            email:'johndue@email.com',
            password_hash: await hash('123456' , 6),
        })
        const { user } = await authenticateUseCase.execute({
            email:'johndue@email.com',
            password: '123456'
        })

        expect(user.id).toEqual(expect.any(String))
    })
    it('should not be able to authenticate with wrong email', async () => {
        await expect(
            authenticateUseCase.execute({
                email: 'johndue@email.com',
                password: '123456',
            })
        ).rejects.toBeInstanceOf(InvalidCredentials)
    })
    
    it('should not be able to authenticate with wrong password', async () => {
        await usersRepository.create({
                name: 'John Due',
                email:'johndue@email.com',
                password_hash: await hash('123456' , 6),
        })

        await expect(
            authenticateUseCase.execute({
                email: 'johndue@email.com',
                password: '516847',
            })
        ).rejects.toBeInstanceOf(InvalidCredentials)
    })    
})
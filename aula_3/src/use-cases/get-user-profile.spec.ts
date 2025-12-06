import { expect , describe , it, beforeEach } from 'vitest'
import { InMemoryUsersRepository } from '@/repositories/in-memory/in-memory-users-repository.js'
import { hash } from 'bcryptjs'
import { GetUserProfileCaseUseCase } from './get-user-profile.js'
import { ResourceNotFoundError } from './errors/resource-not-found-error.js'

let usersRepository: InMemoryUsersRepository
let getUserProfileCaseUseCase: GetUserProfileCaseUseCase

describe('Get Profile Use Case' , () => {
    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository()
        getUserProfileCaseUseCase = new GetUserProfileCaseUseCase(usersRepository)
    })

    it('should be able to get user profile', async () => {
        const createUser = await usersRepository.create({
            name: 'John Due',
            email:'johndue@email.com',
            password_hash: await hash('123456' , 6),
        })

        const { user } = await getUserProfileCaseUseCase.execute({
            userId: createUser.id
        })

        expect(user.name).toEqual('John Due')
    })
    it('should not be able to user profile with wrong id', async () => {
        expect(
            getUserProfileCaseUseCase.execute({
                userId: 'non-existing-id'
            })
        ).rejects.toBeInstanceOf(ResourceNotFoundError)
    })
      
})
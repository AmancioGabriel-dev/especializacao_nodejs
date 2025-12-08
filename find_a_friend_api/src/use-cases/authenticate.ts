import { compare } from "bcryptjs"
import type { Org } from "../../generated/prisma/client"
import type { OrgRepository } from "../repositories/org-repository"
import { InvalidCredentialsError } from "./errors/invalid-credentials-error"

interface AuthenticateUseCaseRequest {
    email: string
    password: string
}

interface AuthenticateUseCaseReply {
    org: Org
}

export class AuthenticateUseCase {
    constructor(private orgRepository: OrgRepository) {}

    async execute({ 
        email,
        password 
    }:AuthenticateUseCaseRequest): Promise<AuthenticateUseCaseReply> {
        const org = await this.orgRepository.findByEmail(email)
        if (!org) {
            throw new InvalidCredentialsError()
        }
        const passwordIsCorrect = await compare(password , org.hash_password)
        if (!passwordIsCorrect) {
            throw new InvalidCredentialsError()
        }
        return { org }
    }
}
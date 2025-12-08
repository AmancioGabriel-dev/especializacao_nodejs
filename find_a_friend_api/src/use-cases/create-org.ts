import { hash } from "bcryptjs"
import type { Org } from "../../generated/prisma/client"
import type { OrgRepository } from "../repositories/org-repository"
import { OrgAlreadyExistsError } from "./errors/org-already-exists-error"

interface CreateOrgUseCaseRequest {
    name: string // nome da organização
    author_name: string // nome do dono da organização
    email: string
    password: string 
    whatsapp: string
    cep: string
    state: string
    city: string
    neighborhood: string
    street: string
}

interface CreateOrgUseCaseReply {
    org: Org
}

export class CreateOrgUseCase {
    constructor(private orgRepository: OrgRepository) {}

    async create({
        name,
        author_name,
        email,
        password,
        whatsapp,
        cep,
        state,
        city,
        neighborhood,
        street
    }: CreateOrgUseCaseRequest): Promise<CreateOrgUseCaseReply> {
        const orgWithSameEmail = await this.orgRepository.findByEmail(email)

        if (orgWithSameEmail) {
            throw new OrgAlreadyExistsError()
        }

        const hash_password = await hash(password , 6)
        const org = await this.orgRepository.create({
            name,
            author_name,
            email,
            hash_password: hash_password,
            whatsapp,
            cep,
            state,
            city,
            neighborhood,
            street,
        })

        return { org }
    }
}
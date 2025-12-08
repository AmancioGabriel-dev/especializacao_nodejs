import { randomUUID } from "node:crypto";
import type { Org } from "../../../generated/prisma/client";
import type { OrgCreateInput } from "../../../generated/prisma/models";
import type { OrgRepository } from "../org-repository";

export class InMemoryOrgRepository implements OrgRepository {
    public items: Org[] = []

    async create(data: OrgCreateInput): Promise<Org> {
        const org = {
            id: data.id ?? randomUUID(),
            name: data.name,
            author_name: data.author_name,
            email: data.email,
            hash_password: data.hash_password,
            whatsapp: data.whatsapp,
            cep: data.cep,
            state: data.state,
            city: data.city,
            neighborhood: data.neighborhood,
            street: data.street,
            createdAt: new Date(),
            updatedAt: new Date(),
        }    
        this.items.push(org)
        return org 
    }

    async findByEmail(email: string): Promise<Org | null> {
        const org = this.items.find((item) => item.email === email)
        if (!org) {
            return null
        }
        return org 
    }

    async findManyByCity(city: string): Promise<Org[] | null> {
        const orgs = this.items.filter((item) => item.city === city)
        if (orgs.length === 0) {
            return null
        }
        return orgs
    }
}
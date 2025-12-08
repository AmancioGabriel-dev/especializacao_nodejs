import type { Org } from "../../../generated/prisma/client";
import type { OrgCreateInput } from "../../../generated/prisma/models";
import { prisma } from "../../lib/prisma";
import type { OrgRepository } from "../org-repository";

export class PrismaOrgRepositroy implements OrgRepository {
    async create(data: OrgCreateInput): Promise<Org> {
        const org = await prisma.org.create({
            data: {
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
            }})
        return org
    }

    async findByEmail(email: string): Promise<Org | null> {
        const org = await prisma.org.findFirst({
            where: {
                email
            }
        })
        if (!org) {
            return null
        }
        return org
    }

    async findManyByCity(city: string): Promise<Org[] | null> {
        const orgs = await prisma.org.findMany({
            where: {
                city
            }
        })
        if (orgs.length === 0) {
            return null
        }
        return orgs
    }
}
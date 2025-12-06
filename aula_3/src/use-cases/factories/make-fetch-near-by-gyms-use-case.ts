import { FetchNearByGymsUseCase } from "../fetch-near-by-gyms.js"
import { PrismaGymsRepository } from "@/repositories/prisma/prisma-gyms-repository.js"

export function makeFetchNearByGymsUseCase() {
    const prismaGymsRepository = new PrismaGymsRepository()
    const fetchNearByGymsUseCase = new FetchNearByGymsUseCase(prismaGymsRepository)
    return fetchNearByGymsUseCase
}
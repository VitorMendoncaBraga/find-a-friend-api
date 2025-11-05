import { PrismaOrganizationsRepository } from "../repositories/prisma/prisma-organizations-repository";
import { PrismaPetRepository } from "../repositories/prisma/prisma-pet-repository";
import { CreatePetService } from "../services/create-pet";

export async function makeCreatePetService(){
    const petRepository = new PrismaPetRepository()
    const organizationRepository = new PrismaOrganizationsRepository()
    const createPetService = new CreatePetService(petRepository, organizationRepository)
    return createPetService
}
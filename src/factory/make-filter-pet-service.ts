import { PrismaPetRepository } from "../repositories/prisma/prisma-pet-repository";
import { FilterPetsService } from '../services/filter-pets'

export async function makeFilterPetService(){
    const petRepository = new PrismaPetRepository
    const filterPetService = new FilterPetsService(petRepository)
    return filterPetService
}
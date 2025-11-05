import { PrismaPetRepository } from "../repositories/prisma/prisma-pet-repository";
import { ViewPetDetailsService } from "../services/view-pet-details";

export async function makeViewPetDetailsService(){
    const petRepository = new PrismaPetRepository
    const viewPetDetailsService = new ViewPetDetailsService(petRepository)
    return viewPetDetailsService
}
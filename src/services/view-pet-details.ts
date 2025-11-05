import { Pet } from "../generated/prisma";
import { IPetRepository } from "../repositories/pet-repository";
import { ResourceNotFoundError } from "./errors/resource-not-found";



interface IViewPetDetailsResponse{
    pet: Pet
}

export class ViewPetDetailsService {
    private petRepository: IPetRepository
    constructor(petRepository: IPetRepository){
        this.petRepository = petRepository
    }

    async execute(id: string): Promise<IViewPetDetailsResponse>{
        const pet = await this.petRepository.filterById(id)

        if(!pet){
            throw new ResourceNotFoundError()
        }

        return { pet }
    }
}
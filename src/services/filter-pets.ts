import { IPetRepository } from "../repositories/pet-repository"

interface IFilterPetByCaracteristcsRequest{
    query: string,
    energy?: "low" | "medium" | "high" | "very_high",
    enviroment?: "small" | "moderate" | "wide",
    size?: 'small' | "medium" | "large",
    page: number
}

export class FilterPetsService{
    private petRepository: IPetRepository

    constructor(petRepository: IPetRepository){
        this.petRepository = petRepository
    }

    async execute({query, page, energy,enviroment,size}: IFilterPetByCaracteristcsRequest){
       return await this.petRepository.filterByCaracteristcs(query, page, energy, enviroment, size)
    }
}
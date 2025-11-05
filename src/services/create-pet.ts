import { Pet, Prisma } from "../generated/prisma";
import { IOrganizationsRepository } from "../repositories/organizations-repository";
import { IPetRepository } from "../repositories/pet-repository";
import { OrganizationDoesNotExistsError } from "./errors/organization-does-not-exists";


export type energyType = "low" | "medium" | "high" | "very_high"
export type enviromentType = "small" | "moderate" | "wide"
export type sizeType = 'small' | "medium" | "large"


export interface ICreatePetServiceRequest{
    name: string,
    description: string,
    energy: energyType,
    enviroment: enviromentType,
    size: sizeType,
    organization_id: string
}

interface ICreatePetServiceResponse{
    pet: Pet
}

export class CreatePetService {
    private petRepository: IPetRepository
    private organizationRepository: IOrganizationsRepository
    constructor(petRepository: IPetRepository,organizationRepository: IOrganizationsRepository){
        this.petRepository = petRepository
        this.organizationRepository = organizationRepository
    }

    async execute(data: ICreatePetServiceRequest){
        
        const organizationExists = await this.organizationRepository.findById(data.organization_id)
        if(!organizationExists){
            throw new OrganizationDoesNotExistsError()
        }

        const pet = await this.petRepository.create(data)
        return {
            pet,
        }
    }
}
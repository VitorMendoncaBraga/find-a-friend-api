
import { Organization } from "../generated/prisma";
import { CreateOrganizationSchema, IOrganizationsRepository } from "../repositories/organizations-repository";
import { hash } from 'bcryptjs'
import { OrganizationAlreadyExists } from "./errors/organization-already-exists";
interface IRegisterOrganizationServiceRequest{
    name: string,
    owner: string,
    description: string,
    email: string,
    password: string,
    phone: string,
    city: string,
    state: string,
    street: string,
    address_number: number,
    zip_code: string
}

interface IRegisterOrganizationServiceResponse{
    organization: Organization
}

export class RegisterOrganizationService{
    private organizationRepository: IOrganizationsRepository

    constructor(organizationRepository: IOrganizationsRepository){
        this.organizationRepository = organizationRepository
    }

    async execute({description,email,name,owner,password,phone,address_number,city,state,street,zip_code}:IRegisterOrganizationServiceRequest) : Promise<IRegisterOrganizationServiceResponse>{

        const organizationWithSameEmail = await this.organizationRepository.findByEmail(email)
        const organizationWithSameName = await this.organizationRepository.findByName(name)
        
        if(organizationWithSameEmail){
            throw new OrganizationAlreadyExists()
        }

        if(organizationWithSameName){
            throw new OrganizationAlreadyExists()
        }

        const password_hash = await hash(password, 10)

        const organization = await this.organizationRepository.create({description,email,name,owner,password_hash,phone,address_number,city,state,street,zip_code})

        return {
            organization,
        }
    }

}
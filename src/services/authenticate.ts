import { compare } from "bcryptjs";
import { IOrganizationsRepository } from "../repositories/organizations-repository";
import { ResourceNotFoundError } from "./errors/resource-not-found";
import { InvalidCredentialsError } from "./errors/invalid-credentials";
import { Organization } from "../generated/prisma";

interface IAuthenticateRequest {
    email: string,
    password: string
}

interface IAuthenticateResponse {
    organization: Organization
}

export class AuthenticateService {
    private organizationRepository: IOrganizationsRepository
    
    constructor(organizationRepository: IOrganizationsRepository){
        this.organizationRepository = organizationRepository
    }
    
    async execute({email, password}: IAuthenticateRequest){
        
        const organization = await this.organizationRepository.findByEmail(email)

        if(!organization){
            throw new InvalidCredentialsError()
        }

        const doesPasswordsMatches = await compare(password, organization.password_hash)

        if(!doesPasswordsMatches){
            throw new InvalidCredentialsError()
        }

        return {
            organization
        }
        

    }
}
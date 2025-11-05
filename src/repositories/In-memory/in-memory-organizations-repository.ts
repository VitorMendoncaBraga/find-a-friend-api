import { Organization, Pet } from "../../generated/prisma";
import { CreateOrganizationSchema, IOrganizationsRepository } from "../organizations-repository";

export class InMemoryOrganizationRepository implements IOrganizationsRepository {
    items: Organization[] = []
    async create(data: CreateOrganizationSchema): Promise<Organization> {
        const newOrganization = {
            ...data,
            created_at: new Date(),
            id: data.id ?? crypto.randomUUID()
        }

        this.items.push(newOrganization)

        return newOrganization
    }

    async findByEmail(email: string) {
        const organizationWithSameEmail = this.items.find((item) => item.email == email)

        if(organizationWithSameEmail){
            return organizationWithSameEmail
        }

        return null
    }

    async findByName(name: string): Promise<Organization | null> {
        const organizationWithSameName = this.items.find((item) => item.name.toLowerCase() == name.toLowerCase())
        
        if(organizationWithSameName){
            return organizationWithSameName
        }

        return null
    }

    async findById(id: string): Promise<Organization | null> {
        const organization =  this.items.find((item) => item.id == id)

        if(!organization){
            return null
        }

        return organization
    }

    
}
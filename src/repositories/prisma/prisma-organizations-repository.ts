
import { prisma } from "../../lib/prisma";
import { CreateOrganizationSchema, IOrganizationsRepository } from "../organizations-repository";

export class PrismaOrganizationsRepository implements IOrganizationsRepository{
    async create(data: CreateOrganizationSchema) {

        const organization = await prisma.organization.create({
            data,
        })
        return organization
    }

    async findByEmail(email: string) {

        const organization = await prisma.organization.findUnique({
            where: {
                email,
            }
        })

        return organization
    }

    async findById(id: string) {

        const organization = await prisma.organization.findUnique({
            where: {
                id,
            }
        })

        return organization
    }

    async findByName(name: string) {

         const organization = await prisma.organization.findUnique({
            where: {
                name,
            }
        })

        return organization
    }
    
}
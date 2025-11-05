import { PrismaOrganizationsRepository } from "../repositories/prisma/prisma-organizations-repository";
import { RegisterOrganizationService } from "../services/register-organization";

export function makeRegisterOrganizationService(){
    const organizationRepository = new PrismaOrganizationsRepository()
    const registerOrganizationService = new RegisterOrganizationService(organizationRepository)
    return registerOrganizationService
}
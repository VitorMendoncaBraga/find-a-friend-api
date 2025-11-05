import { PrismaOrganizationsRepository } from "../repositories/prisma/prisma-organizations-repository";
import { AuthenticateService } from "../services/authenticate";

export async function makeAuthenticateService(){
    const organizationRepository = new PrismaOrganizationsRepository()
    const authenticateService = new AuthenticateService(organizationRepository)
    return authenticateService
}
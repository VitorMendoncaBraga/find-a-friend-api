import { FastifyReply } from "fastify/types/reply";
import { FastifyRequest } from "fastify/types/request";
import z from "zod";
import { makeRegisterOrganizationService } from "../../factory/make-register-organization-service";
import { OrganizationAlreadyExists } from "../../services/errors/organization-already-exists";

    const registerOrganizationSchema = z.object({
        name: z.string().nonempty(),
        description: z.string().nonempty(),
        email: z.email().nonempty(),
        owner: z.string().nonempty(),
        password: z.string().nonempty().min(6),
        phone: z.string().nonempty(),
        address_number: z.number().nonnegative().nonoptional(),
        city: z.string().nonempty(),
        state: z.string().nonempty(),
        street: z.string().nonempty(),
        zip_code: z.string().nonempty(),
    })

export async function registerOrganizationController(req: FastifyRequest, reply: FastifyReply){
    try{
        const {address_number,city,description,email,name,owner,password,phone,state,street,zip_code} = registerOrganizationSchema.parse(req.body)
        const registerOrganizationService = makeRegisterOrganizationService()
        await registerOrganizationService.execute({description,email,name,owner,password,phone,address_number,city,state,street,zip_code})
        return reply.status(201).send()
    }
    catch(error){
        if(error instanceof OrganizationAlreadyExists){
            return reply.status(409).send({error: error.message})
        }
    }
}
import { Organization, Pet } from "../generated/prisma";
import z from 'zod'

const createOrganizationSchema = z.object({
    id: z.string().optional(),
    name: z.string().nonempty(),
    owner: z.string().nonempty(),
    description: z.string().nonempty(),
    phone: z.string().nonempty(),
    email: z.email(),
    password_hash: z.string().nonempty(),
    state: z.string().nonempty(),
    city: z.string().nonempty(),
    address_number: z.number(),
    street: z.string().nonempty(),
    zip_code: z.string().nonempty()
})

export type CreateOrganizationSchema = z.infer<typeof createOrganizationSchema>

export interface IOrganizationsRepository{
    create(data: CreateOrganizationSchema): Promise<Organization>
    findByEmail(email: string): Promise<Organization | null>
    findByName(name: string): Promise<Organization | null>
    findById(id: string): Promise<Organization | null>
    items?: Organization[]
}
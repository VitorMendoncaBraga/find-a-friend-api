import { Pet, Prisma } from "../generated/prisma";
import { energyType, enviromentType, sizeType } from "../services/create-pet";


export interface IPetRepository {
    create(data: Prisma.PetUncheckedCreateInput): Promise<Pet>
   
    filterById(id: string): Promise<Pet | null>
    filterByCaracteristcs(query: string, page: number, energy?: energyType , enviroment?: enviromentType, size?: sizeType): Promise<Pet[]>
}
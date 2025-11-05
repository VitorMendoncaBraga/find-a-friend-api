import { Prisma, Pet } from "../../generated/prisma";
import { prisma } from "../../lib/prisma";
import {
  energyType,
  enviromentType,
  sizeType,
} from "../../services/create-pet";
import { IPetRepository } from "../pet-repository";

export class PrismaPetRepository implements IPetRepository {
  async create(data: Prisma.PetUncheckedCreateInput) {
    const pet = await prisma.pet.create({
      data,
    });

    return pet;
  }

  async filterByCaracteristcs(
    query: string,
    page: number,
    energy?: energyType,
    enviroment?: enviromentType,
    size?: sizeType
  ) {
    const where: Prisma.PetWhereInput = {
      organization: {
        city:{ 
          equals: query
        }
      },
    };

    // 2. Adiciona as características ao filtro SOMENTE se elas foram passadas
    if (energy) {
      where.energy = energy;
    }
    if (enviroment) {
      where.enviroment = enviroment;
    }
    if (size) {
      where.size = size;
    }

    // 3. Executa a busca com os filtros e paginação
    // const pets = await prisma.pet.findMany({
    //   where, // O objeto de filtros que montamos
    //   take: 20, // O número de itens por página (conforme seu requisito)
    //   skip: (page - 1) * 20, // Lógica para pular para a página correta
    // });

    const pets = await prisma.pet.findMany({
      where,
      take: 20,
      skip: (page - 1) * 20
    })

    return pets;
  }

  async filterById(id: string) {
    const pet = await prisma.pet.findFirst({
      where: {
        id,
      },
    });

    return pet;
  }
}

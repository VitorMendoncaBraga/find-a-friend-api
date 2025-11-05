import { Prisma, Pet, Organization } from "../../generated/prisma";
import { energyType, enviromentType, sizeType } from "../../services/create-pet";
import { IPetRepository } from "../pet-repository";

export class InMemoryPetRepository implements IPetRepository {
  private items: Pet[] = [];
  private organizations: Organization[];

  constructor(organizations: Organization[]) {
    this.organizations = organizations;
  }
  async create(data: Prisma.PetUncheckedCreateInput): Promise<Pet> {
    const pet: Pet = {
      ...data,
      id: crypto.randomUUID(),
      created_at: new Date(),
    };

    await this.items.push(pet);
    return pet;
  }

  async filterByCity(query: string): Promise<Pet[]> {
    const organizationsFilteredByCity = this.organizations.filter(
      (item) => item.city.toLowerCase() == query.toLowerCase()
    );
    const filteredPets: Pet[] = [];
    organizationsFilteredByCity.forEach((org) => {
      this.items.forEach((pet) => {
        if (pet.organization_id == org.id) {
          filteredPets.push(pet);
        }
      });
    });

    return filteredPets;
  }

  async filterById(id: string) {
    const pet = this.items.find((pet) => pet.id == id);
    
    if (!pet) {
      return null;
    }

    return pet;
  }

  async filterByCaracteristcs(query: string, page: number, energy?: energyType, enviroment?: enviromentType, size?: sizeType): Promise<Pet[]> {
      const organizationsFilteredByCity = this.organizations.filter(
      (item) => item.city.toLowerCase() == query.toLowerCase()
    );
    const filteredPets: Pet[] = [];
    organizationsFilteredByCity.forEach((org) => {
      this.items.forEach((pet) => {
        if (pet.organization_id == org.id) {
          filteredPets.push(pet);
        }
      });
    });
      return filteredPets.filter((pet) => (!energy ||pet.energy == energy) && (!enviroment || pet.enviroment == enviroment) && (!size || pet.size == size)).slice((page - 1)  * 20, page * 20)
  }
}

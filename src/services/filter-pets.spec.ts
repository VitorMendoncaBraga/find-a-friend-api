import { beforeEach, describe, expect, it } from "vitest";
import { IPetRepository } from "../repositories/pet-repository";

import { InMemoryPetRepository } from "../repositories/In-memory/in-memory-pet-repository";
import { IOrganizationsRepository } from "../repositories/organizations-repository";
import { InMemoryOrganizationRepository } from "../repositories/In-memory/in-memory-organizations-repository";
import bcrypt from "bcryptjs";
import { FilterPetsService } from "./filter-pets";

let petRepository: IPetRepository;
let organizationRepository: IOrganizationsRepository;
let filterPetsService: FilterPetsService;

describe("Filter pets by caracteristics", () => {
  beforeEach(() => {
    organizationRepository = new InMemoryOrganizationRepository();
     if(organizationRepository.items){
          petRepository = new InMemoryPetRepository(organizationRepository.items);
        }
    filterPetsService = new FilterPetsService(petRepository);
  });

   it("should be filter a pet by city and receive 20 items pagineted", async () => {
    await organizationRepository.create({
      name: "Organization-01",
      description: "Organization-01",
      email: "johndoe@example.com",
      owner: "John Doe",
      password_hash: await bcrypt.hash("123456", 10),
      phone: "(99) 99999999",
      id: "Organization-01",
      city: "exampleCity",
      state: "exampleState",
      address_number: 999,
      street: "exampleStreet",
      zip_code: "9999-9999",
    });

    for (let i = 1; i < 23; i++) {
      await petRepository.create({
        name: `pet-${i}`,
        description: `pet-${i}-description`,
        energy: "high",
        enviroment: "moderate",
        size: "large",
        organization_id: "Organization-01",
      });
    }

    const filteredPets = await filterPetsService.execute({
      query: "exampleCity",
      page: 1,
    });

    expect(filteredPets).toHaveLength(20);
  });

  it("should be filter a pet by energy", async () => {
    await organizationRepository.create({
      name: "Organization-01",
      description: "Organization-01",
      email: "johndoe@example.com",
      owner: "John Doe",
      password_hash: await bcrypt.hash("123456", 10),
      phone: "(99) 99999999",
      id: "Organization-01",
      city: "exampleCity",
      state: "exampleState",
      address_number: 999,
      street: "exampleStreet",
      zip_code: "9999-9999",
    });

    await petRepository.create({
      name: "pet-01",
      description: "pet-01-description",
      energy: "high",
      enviroment: "moderate",
      size: "large",
      organization_id: "Organization-01",
    });

    await petRepository.create({
      name: "pet-02",
      description: "pet-02-description",
      energy: "high",
      enviroment: "wide",
      size: "medium",
      organization_id: "Organization-01",
    });

    await petRepository.create({
      name: "pet-03",
      description: "pet-03-description",
      energy: "low",
      enviroment: "wide",
      size: "medium",
      organization_id: "Organization-01",
    });

    const filteredPets = await filterPetsService.execute({
      query: "exampleCity",
      page: 1,
      energy: "high",
    });

    expect(filteredPets).toHaveLength(2);
  });

  it("should be filter a pet by enviroment", async () => {
    await organizationRepository.create({
      name: "Organization-01",
      description: "Organization-01",
      email: "johndoe@example.com",
      owner: "John Doe",
      password_hash: await bcrypt.hash("123456", 10),
      phone: "(99) 99999999",
      id: "Organization-01",
      city: "exampleCity",
      state: "exampleState",
      address_number: 999,
      street: "exampleStreet",
      zip_code: "9999-9999",
    });

    await petRepository.create({
      name: "pet-01",
      description: "pet-01-description",
      energy: "high",
      enviroment: "moderate",
      size: "large",
      organization_id: "Organization-01",
    });

    await petRepository.create({
      name: "pet-02",
      description: "pet-02-description",
      energy: "high",
      enviroment: "wide",
      size: "medium",
      organization_id: "Organization-01",
    });

    await petRepository.create({
      name: "pet-03",
      description: "pet-03-description",
      energy: "low",
      enviroment: "wide",
      size: "medium",
      organization_id: "Organization-01",
    });

    const filteredPets = await filterPetsService.execute({
      query: "exampleCity",
      page: 1,
      enviroment: "wide",
    });

    expect(filteredPets).toHaveLength(2);
  });

  it("should be filter a pet by size", async () => {
    await organizationRepository.create({
      name: "Organization-01",
      description: "Organization-01",
      email: "johndoe@example.com",
      owner: "John Doe",
      password_hash: await bcrypt.hash("123456", 10),
      phone: "(99) 99999999",
      id: "Organization-01",
      city: "exampleCity",
      state: "exampleState",
      address_number: 999,
      street: "exampleStreet",
      zip_code: "9999-9999",
    });

    await petRepository.create({
      name: "pet-01",
      description: "pet-01-description",
      energy: "high",
      enviroment: "moderate",
      size: "large",
      organization_id: "Organization-01",
    });

    await petRepository.create({
      name: "pet-02",
      description: "pet-02-description",
      energy: "high",
      enviroment: "wide",
      size: "medium",
      organization_id: "Organization-01",
    });

    await petRepository.create({
      name: "pet-03",
      description: "pet-03-description",
      energy: "low",
      enviroment: "wide",
      size: "medium",
      organization_id: "Organization-01",
    });

    const filteredPets = await filterPetsService.execute({
      query: "exampleCity",
      page: 1,
      size: "medium",
    });

    expect(filteredPets).toHaveLength(2);
  });

  it("should be filter a pet by energy and receive 20 items pagineted", async () => {
    await organizationRepository.create({
      name: "Organization-01",
      description: "Organization-01",
      email: "johndoe@example.com",
      owner: "John Doe",
      password_hash: await bcrypt.hash("123456", 10),
      phone: "(99) 99999999",
      id: "Organization-01",
      city: "exampleCity",
      state: "exampleState",
      address_number: 999,
      street: "exampleStreet",
      zip_code: "9999-9999",
    });

    for (let i = 1; i < 23; i++) {
      await petRepository.create({
        name: `pet-${i}`,
        description: `pet-${i}-description`,
        energy: "high",
        enviroment: "moderate",
        size: "large",
        organization_id: "Organization-01",
      });
    }

    const filteredPets = await filterPetsService.execute({
      query: "exampleCity",
      page: 1,
      energy: "high",
    });

    expect(filteredPets).toHaveLength(20);
  });

  it("should be filter a pet by energy and receive 2 items pagineted", async () => {
    await organizationRepository.create({
      name: "Organization-01",
      description: "Organization-01",
      email: "johndoe@example.com",
      owner: "John Doe",
      password_hash: await bcrypt.hash("123456", 10),
      phone: "(99) 99999999",
      id: "Organization-01",
      city: "exampleCity",
      state: "exampleState",
      address_number: 999,
      street: "exampleStreet",
      zip_code: "9999-9999",
    });

    for (let i = 1; i < 23; i++) {
      await petRepository.create({
        name: `pet-${i}`,
        description: `pet-${i}-description`,
        energy: "high",
        enviroment: "moderate",
        size: "large",
        organization_id: "Organization-01",
      });
    }

    const filteredPets = await filterPetsService.execute({
      query: "exampleCity",
      page: 2,
      energy: "high",
    });

    expect(filteredPets).toHaveLength(2);
  });


});

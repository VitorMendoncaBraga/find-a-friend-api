import { beforeEach, describe, expect, it } from "vitest";
import { IPetRepository } from "../repositories/pet-repository";
import { CreatePetService, ICreatePetServiceRequest } from "./create-pet";
import { InMemoryPetRepository } from "../repositories/In-memory/in-memory-pet-repository";
import { IOrganizationsRepository } from "../repositories/organizations-repository";
import { InMemoryOrganizationRepository } from "../repositories/In-memory/in-memory-organizations-repository";
import bcrypt from "bcryptjs";
import { OrganizationDoesNotExistsError } from "./errors/organization-does-not-exists";

let petRepository: IPetRepository;
let organizationRepository: IOrganizationsRepository
let createPetService: CreatePetService;

describe("Create pet service", () => {
  beforeEach(() => {
    organizationRepository = new InMemoryOrganizationRepository
    petRepository = new InMemoryPetRepository(organizationRepository.items ?? []);
    createPetService = new CreatePetService(petRepository, organizationRepository);
  });

  it("should be able to register a pet", async () => {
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
        zip_code: "9999-9999"
    })

    const newPet: ICreatePetServiceRequest = {
      name: "Pet",
      description: "This pet likes to eat beef",
      energy: "high",
      enviroment: "moderate",
      size: "medium",
      organization_id: "Organization-01",
    };

    const { pet } = await createPetService.execute(newPet);

    expect(pet.id).toEqual(expect.any(String));
  });

  it("not should be able to register a pet in a non-existent organization", async () => {

    const newPet: ICreatePetServiceRequest = {
      name: "Pet",
      description: "This pet likes to eat beef",
      energy: "high",
      enviroment: "moderate",
      size: "medium",
      organization_id: "existent-organization",
    };

    expect(async () => {
        await createPetService.execute(newPet)
    }).rejects.toBeInstanceOf(OrganizationDoesNotExistsError)
  });


  
});

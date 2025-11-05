import { beforeEach, describe, expect, it } from "vitest";
import { IPetRepository } from "../repositories/pet-repository";
import { InMemoryPetRepository } from "../repositories/In-memory/in-memory-pet-repository";
import { IOrganizationsRepository } from "../repositories/organizations-repository";
import { InMemoryOrganizationRepository } from "../repositories/In-memory/in-memory-organizations-repository";
import bcrypt from "bcryptjs";
import { ViewPetDetailsService } from "./view-pet-details";

let petRepository: IPetRepository;
let organizationRepository: IOrganizationsRepository;
let viewPetDetailsService: ViewPetDetailsService;

describe("View pet details service", () => {
  beforeEach(() => {
    organizationRepository = new InMemoryOrganizationRepository();
     if(organizationRepository.items){
          petRepository = new InMemoryPetRepository(organizationRepository.items);
        }
    viewPetDetailsService = new ViewPetDetailsService(petRepository);
  });

  it("should be able to view pet details", async () => {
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

    const newPet = await petRepository.create({
      name: "pet-01",
      description: "pet-01-description",
      energy: "high",
      enviroment: "moderate",
      size: "large",
      organization_id: "Organization-01",
    });

    const { pet } = await viewPetDetailsService.execute(newPet.id);

    expect(pet.id).toEqual(expect.any(String));
  });
});

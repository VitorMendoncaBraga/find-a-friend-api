import { describe, it, expect, beforeEach } from "vitest";
import { IOrganizationsRepository } from "../repositories/organizations-repository";
import { RegisterOrganizationService } from "./register-organization";
import { InMemoryOrganizationRepository } from "../repositories/In-memory/in-memory-organizations-repository";
import { OrganizationAlreadyExists } from "./errors/organization-already-exists";

let organizationRepository: IOrganizationsRepository;
let registerOrganizationService: RegisterOrganizationService;

describe("Register organization service", () => {
  beforeEach(() => {
    organizationRepository = new InMemoryOrganizationRepository();
    registerOrganizationService = new RegisterOrganizationService(
      organizationRepository
    );
  });

  it("should be able to register an unexistent organization", async () => {
    const { organization } = await registerOrganizationService.execute({
      name: "Org-1",
      description: "Best org",
      email: "johndoe@example.com",
      owner: "John Doe",
      password: "123456",
      phone: "(99) 999999999",
      city: "exampleCity",
      state: "exampleState",
      address_number: 999,
      street: "exampleStreet",
      zip_code: "9999-9999",
    });

    expect(organization.id).toEqual(expect.any(String));
  });

  it("should not be able to register an exisistent organization with the same email", async () => {
    await registerOrganizationService.execute({
     name: "Org-1",
      description: "Best org",
      email: "johndoe@example.com",
      owner: "John Doe",
      password: "123456",
      phone: "(99) 999999999",
      city: "exampleCity",
      state: "exampleState",
      address_number: 999,
      street: "exampleStreet",
      zip_code: "9999-9999",
    });

    expect(async () => {
      await registerOrganizationService.execute({
       name: "Org-12",
      description: "Best org",
      email: "johndoe@example.com",
      owner: "John Doe",
      password: "123456",
      phone: "(99) 999999999",
      city: "exampleCity",
      state: "exampleState",
      address_number: 999,
      street: "exampleStreet",
      zip_code: "9999-9999",
      });
    }).rejects.toBeInstanceOf(OrganizationAlreadyExists);
  });

  it("should not be able to register an exisistent organization with the same name", async () => {
    await registerOrganizationService.execute({
      name: "Org-1",
      description: "Best org",
      email: "johndoe@example.com",
      owner: "John Doe",
      password: "123456",
      phone: "(99) 999999999",
      city: "exampleCity",
      state: "exampleState",
      address_number: 999,
      street: "exampleStreet",
      zip_code: "9999-9999",
    });

    expect(async () => {
      await registerOrganizationService.execute({
       name: "Org-1",
      description: "Best org",
      email: "johndoe2@example.com",
      owner: "John Doe",
      password: "123456",
      phone: "(99) 999999999",
      city: "exampleCity",
      state: "exampleState",
      address_number: 999,
      street: "exampleStreet",
      zip_code: "9999-9999",
      });
    }).rejects.toBeInstanceOf(OrganizationAlreadyExists);
  });
});

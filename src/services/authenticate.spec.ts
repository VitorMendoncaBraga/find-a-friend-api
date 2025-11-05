import { beforeEach, describe, expect, it } from "vitest";
import { IOrganizationsRepository } from "../repositories/organizations-repository";
import { InMemoryOrganizationRepository } from "../repositories/In-memory/in-memory-organizations-repository";
import bcrypt from "bcryptjs";
import { AuthenticateService } from "./authenticate";
import { ResourceNotFoundError } from "./errors/resource-not-found";
import { InvalidCredentialsError } from "./errors/invalid-credentials";

let organizationRepository: IOrganizationsRepository;
let authenticateService: AuthenticateService;

describe("Authenticate service", () => {

  beforeEach(() => {
    organizationRepository = new InMemoryOrganizationRepository();

    authenticateService = new AuthenticateService(organizationRepository);
  });

  it("should be able to authenticate", async () => {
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
    const email = "johndoe@example.com";
    const password = "123456";
    const { organization } = await authenticateService.execute({
      email,
      password,
    });
    expect(organization.id).toEqual(expect.any(String));
  });

  it("not should be able to authenticate with the wrong e-mail", async () => {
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
    const email = "wrong-email";
    const password = "123456";
    expect(async () => {
      await authenticateService.execute({
        email,
        password,
      });
    }).rejects.toBeInstanceOf(InvalidCredentialsError);
  });

  it("not should be able to authenticate with the wrong password", async () => {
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
    const email = "johndoe@example.com";
    const password = "wrong-password";
    expect(async () => {
      await authenticateService.execute({
        email,
        password,
      });
    }).rejects.toBeInstanceOf(InvalidCredentialsError);
  });
  
});

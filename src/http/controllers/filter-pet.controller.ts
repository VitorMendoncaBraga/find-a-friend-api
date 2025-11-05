import { type FastifyRequest, type FastifyReply } from "fastify";
import z, { size } from "zod";
import { makeCreatePetService } from "../../factory/make-create-pet-service";
import { OrganizationDoesNotExistsError } from "../../services/errors/organization-does-not-exists";
import { makeFilterPetService } from "../../factory/make-filter-pet-service";
import { ResourceNotFoundError } from "../../services/errors/resource-not-found";

interface FilterPetQuery{
  query: string,
  page: number,
  energy?: "low" | "medium" | "high" | "very_high",
  size?: "small" | "medium" | "large",
  enviroment?: "small" | "moderate" | "wide"
}

export async function filterPetsController(
  req: FastifyRequest<{Querystring: FilterPetQuery}>,
  reply: FastifyReply
) {
  try {
    const { query,page,energy,enviroment,size } = req.query
    const filterPetsService = await makeFilterPetService();
    const pets = await filterPetsService.execute({
      query,
      page,
      energy,
      enviroment,
      size,
    });
    return reply.status(200).send(pets);
  } catch (error) {
    reply.status(500).send("Internal server error");
  }
}

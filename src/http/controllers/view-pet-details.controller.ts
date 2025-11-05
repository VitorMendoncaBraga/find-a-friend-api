import { type FastifyRequest, type FastifyReply } from "fastify";
import z, { size } from "zod";
import { makeCreatePetService } from "../../factory/make-create-pet-service";
import { OrganizationDoesNotExistsError } from "../../services/errors/organization-does-not-exists";
import { makeViewPetDetailsService } from "../../factory/make-view-pet-details-service";
import { ResourceNotFoundError } from "../../services/errors/resource-not-found";

const viewPetDetailsRequestSchema = z.object({
  id: z.string().nonempty(),
});

export async function viewPetDetailsController(
  req: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { id } = viewPetDetailsRequestSchema.parse(req.params);
    const viewPetDetailsService = await makeViewPetDetailsService();
    const {pet} = await viewPetDetailsService.execute(id)
    return reply.status(200).send(pet);
  } catch (error) {
    if (error instanceof ResourceNotFoundError) {
      reply.status(400).send({error: error.message});
    }
  }
}

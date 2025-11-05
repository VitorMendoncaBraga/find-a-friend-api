import { type FastifyRequest, type FastifyReply } from "fastify";
import z from "zod";
import { makeCreatePetService } from "../../factory/make-create-pet-service";
import { OrganizationDoesNotExistsError } from "../../services/errors/organization-does-not-exists";

const createPetControllerRequestSchema = z.object({
  name: z.string().nonempty(),
  description: z.string().nonempty(),
  energy: z.enum(["low", "medium", "high", "very_high"]),
  enviroment: z.enum(["small", "moderate", "wide"]),
  size: z.enum(["small", "medium", "large"]),
  organization_id: z.string().nonempty(),
});

export async function createPetController(
  req: FastifyRequest,
  reply: FastifyReply
) {
  // O try/catch foi removido daqui.
  // Agora, se o .parse() falhar, ele vai lançar um ZodError
  // que será capturado pelo seu setErrorHandler global em app.ts.
  const { description, energy, enviroment, name, organization_id, size } =
    createPetControllerRequestSchema.parse(req.body);

  try {
    const createPetService = await makeCreatePetService();
    await createPetService.execute({
      description,
      energy,
      enviroment,
      name,
      organization_id,
      size,
    });
    
    // Agora, esta linha só será alcançada se a validação e o serviço tiverem sucesso.
    return reply.status(201).send();

  } catch (error) {
    // Você pode manter um try/catch apenas para os erros específicos do service
    if (error instanceof OrganizationDoesNotExistsError) {
      // Retorna 400 (Bad Request) que é mais apropriado que 404 para este caso
      return reply.status(400).send({ error: error.message });
    }

    // Se for um erro inesperado do service, relance para o handler global tratar
    throw error;
  }
}
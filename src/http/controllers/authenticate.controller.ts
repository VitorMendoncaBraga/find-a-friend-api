import { type FastifyRequest, type FastifyReply} from "fastify";
import z from "zod";
import { makeAuthenticateService } from "../../factory/make-authenticate-service";
import { ResourceNotFoundError } from "../../services/errors/resource-not-found";
import { InvalidCredentialsError } from "../../services/errors/invalid-credentials";

const authenticateRequestBodySchema = z.object({
  email: z.email().nonempty(),
  password: z.string().min(6).nonempty(),
});

export async function authenticateController(
  req: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { email, password } = authenticateRequestBodySchema.parse(req.body);
    const authenticateService = await makeAuthenticateService();
    const { organization } = await authenticateService.execute({
      email,
      password,
    });

    console.log(organization)

    const token = await reply.jwtSign(
      {},
      {
        sign: {
          sub: organization.id,
        },
      }
    );

    reply.status(200).send({ token }); 

  } catch (error) {
    if (error instanceof InvalidCredentialsError) {
      reply.status(400).send({ error: error.message });
    }
  }
}

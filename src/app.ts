import fastify from 'fastify'
import fastifyJwt from "@fastify/jwt";
import { env } from './env';
import { appRoutes } from './http/routes/routes';
import { ZodError } from 'zod';
export const app = fastify()

app.register(fastifyJwt, {
    secret: env.JWT_SECRET
})

app.register(appRoutes)

app.setErrorHandler((error, request ,reply) => {
    if(error instanceof ZodError){
        return reply.status(400).send({message: "Validade error.", issues: error.format()})
    }
    return reply.status(500).send({message: "Internal server error"})
})
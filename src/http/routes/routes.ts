import { FastifyInstance } from "fastify";
import { authenticateController } from "../controllers/authenticate.controller";
import { createPetController } from "../controllers/create-pet.controller";
import { verifyJWT } from "../middlewares/verifyJwt";
import { registerOrganizationController } from "../controllers/register-organization.controller";
import { viewPetDetailsController } from "../controllers/view-pet-details.controller";
import { filterPetsController } from "../controllers/filter-pet.controller";

export function appRoutes(app: FastifyInstance){
    app.post("/authenticate", authenticateController)
    app.post("/create-pet", {onRequest: [verifyJWT]}, createPetController)
    app.post("/register", registerOrganizationController)
    app.get("/pet/:id", {onRequest: [verifyJWT] } , viewPetDetailsController)
    
    app.get("/filter-pets", filterPetsController)
}
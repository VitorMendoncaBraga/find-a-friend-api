export class OrganizationDoesNotExistsError extends Error{
    constructor(){
        super("Organization does not exists")
    }
}
export class OrgAlreadyExistsError extends Error {
    constructor() {
        super('A Org with this email already exists.')
    }
}
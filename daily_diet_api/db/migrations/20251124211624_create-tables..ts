import { TableBuilder, type Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable('users' , (table) => {
        table.uuid('id').primary()
        table.uuid('sessionId')
        table.string('name').notNullable()
        table.string('email').notNullable()
        table.timestamp('created_at').defaultTo(knex.fn.now()).notNullable()
    })

    await knex.schema.createTable('meals' , (table) => {
        table.uuid('id').primary()
        table.uuid('user_id').notNullable()
        table.string('name').notNullable()
        table.string('description').notNullable()
        table.timestamp('meal_time').defaultTo(knex.fn.now()).notNullable()
        table.boolean('in_diet').notNullable()
        table.foreign('user_id').references('id').inTable('users')
    })
}

export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTable('meals')
    await knex.schema.dropTable('users')
}
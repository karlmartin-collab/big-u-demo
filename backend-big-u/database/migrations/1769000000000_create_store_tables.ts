import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('stores', (table) => {
      table.increments('id')
      table.string('name').notNullable()
    })
    this.schema.createTable('products', (table) => {
      table.increments('id')
      table.string('name').notNullable()
      table.string('sku').notNullable().unique()
      table.integer('stock').notNullable().defaultTo(0)
    })
    this.schema.createTable('suppliers', (table) => {
      table.increments('id')
      table.string('name').notNullable()
      table.string('email').nullable()
    })
    this.schema.createTable('supplier_products', (table) => {
      table.increments('id')
      table.integer('supplier_id').unsigned().notNullable().references('id').inTable('suppliers')
      table.integer('product_id').unsigned().notNullable().references('id').inTable('products')
      table.string('reference').notNullable()
      table.integer('price_cents').notNullable()
      table.unique(['supplier_id', 'product_id'])
      table.unique(['supplier_id', 'reference'])
    })
    this.schema.createTable('purchase_orders', (table) => {
      table.increments('id')
      table.integer('supplier_id').unsigned().notNullable().references('id').inTable('suppliers')
      table.string('status').notNullable().defaultTo('pending')
      table.timestamp('created_at').notNullable().defaultTo(this.now())
      table.timestamp('received_at').nullable()
    })
    this.schema.createTable('purchase_order_lines', (table) => {
      table.increments('id')
      table.integer('order_id').unsigned().notNullable().references('id').inTable('purchase_orders')
      table.integer('product_id').unsigned().notNullable().references('id').inTable('products')
      table.string('product_name').notNullable()
      table.string('reference').notNullable()
      table.integer('quantity').notNullable()
      table.integer('price_cents').notNullable()
    })
    this.defer(async (db) => {
      await db.table('stores').insert({ name: 'Mon magasin' })
    })
  }

  async down() {
    this.schema.dropTable('purchase_order_lines')
    this.schema.dropTable('purchase_orders')
    this.schema.dropTable('supplier_products')
    this.schema.dropTable('suppliers')
    this.schema.dropTable('products')
    this.schema.dropTable('stores')
  }
}

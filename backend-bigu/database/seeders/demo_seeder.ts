import { BaseSeeder } from '@adonisjs/lucid/seeders'
import db from '@adonisjs/lucid/services/db'

export default class extends BaseSeeder {
  async run() {
    await db.transaction(async (trx) => {
      let supplier = await trx.from('suppliers').where('name', 'Fournisseur Démo').first()
      if (!supplier) {
        const [id] = await trx.table('suppliers').insert({
          name: 'Fournisseur Démo',
          email: 'contact@example.com',
        })
        supplier = { id }
      }

      for (const item of [
        { name: 'Café en grains', sku: 'DEMO-CAFE', stock: 12, reference: 'CAF-001', price: 725 },
        { name: 'Thé vert', sku: 'DEMO-THE', stock: 8, reference: 'THE-001', price: 430 },
        { name: 'Sucre', sku: 'DEMO-SUCRE', stock: 20, reference: 'SUC-001', price: 190 },
      ]) {
        let product = await trx.from('products').where('sku', item.sku).first()
        if (!product) {
          const [id] = await trx.table('products').insert({
            name: item.name,
            sku: item.sku,
            stock: item.stock,
          })
          product = { id }
        }
        const offer = await trx
          .from('supplier_products')
          .where('supplier_id', supplier.id)
          .where('product_id', product.id)
          .first()
        if (!offer) {
          await trx.table('supplier_products').insert({
            supplier_id: supplier.id,
            product_id: product.id,
            reference: item.reference,
            price_cents: item.price,
          })
        }
      }
    })
  }
}

import db from '@adonisjs/lucid/services/db'
import { Exception } from '@adonisjs/core/exceptions'

function notFound(label: string): never {
  throw new Exception(`${label} introuvable`, { status: 404 })
}

function conflict(message: string): never {
  throw new Exception(message, { status: 409 })
}

function validId(id: number, label: string) {
  if (!Number.isSafeInteger(id) || id < 1) notFound(label)
}

export default class StoreService {
  async store() {
    return db.from('stores').where('id', 1).firstOrFail()
  }

  async updateStore(name: string) {
    await db.from('stores').where('id', 1).update({ name })
    return this.store()
  }

  products() {
    return db.from('products').orderBy('name')
  }

  async product(id: number) {
    validId(id, 'Produit')
    return (await db.from('products').where('id', id).first()) || notFound('Produit')
  }

  async saveProduct(data: { name: string; sku: string }, id?: number) {
    if (id !== undefined) await this.product(id)
    const duplicate = await db.from('products').where('sku', data.sku).first()
    if (duplicate && duplicate.id !== id) conflict('Cette référence produit existe déjà')
    if (id !== undefined) {
      await db.from('products').where('id', id).update(data)
      return this.product(id)
    }
    const [newId] = await db.table('products').insert(data)
    return this.product(newId)
  }

  async setStock(id: number, stock: number) {
    await this.product(id)
    await db.from('products').where('id', id).update({ stock })
    return this.product(id)
  }

  suppliers() {
    return db.from('suppliers').orderBy('name')
  }

  async supplier(id: number) {
    validId(id, 'Fournisseur')
    return (await db.from('suppliers').where('id', id).first()) || notFound('Fournisseur')
  }

  async saveSupplier(data: { name: string; email?: string | null }, id?: number) {
    const values = { name: data.name, email: data.email || null }
    if (id !== undefined) {
      await this.supplier(id)
      await db.from('suppliers').where('id', id).update(values)
      return this.supplier(id)
    }
    const [newId] = await db.table('suppliers').insert(values)
    return this.supplier(newId)
  }

  offers(supplierId?: number) {
    const query = db
      .from('supplier_products as sp')
      .join('suppliers as s', 's.id', 'sp.supplier_id')
      .join('products as p', 'p.id', 'sp.product_id')
      .select(
        'sp.id',
        'sp.supplier_id',
        'sp.product_id',
        'sp.reference',
        'sp.price_cents',
        's.name as supplier_name',
        'p.name as product_name'
      )
      .orderBy('s.name')
      .orderBy('p.name')
    if (supplierId) query.where('sp.supplier_id', supplierId)
    return query
  }

  async offer(id: number) {
    validId(id, 'Article fournisseur')
    return (await this.offers().where('sp.id', id).first()) || notFound('Article fournisseur')
  }

  async saveOffer(
    data: { supplierId: number; productId: number; reference: string; priceCents: number },
    id?: number
  ) {
    if (id !== undefined) await this.offer(id)
    await this.supplier(data.supplierId)
    await this.product(data.productId)
    const duplicate = await db
      .from('supplier_products')
      .where('supplier_id', data.supplierId)
      .where((query) =>
        query.where('product_id', data.productId).orWhere('reference', data.reference)
      )
      .if(id !== undefined, (query) => query.whereNot('id', id!))
      .first()
    if (duplicate) conflict('Produit ou référence déjà présent chez ce fournisseur')
    const values = {
      supplier_id: data.supplierId,
      product_id: data.productId,
      reference: data.reference,
      price_cents: data.priceCents,
    }
    if (id !== undefined) {
      await db.from('supplier_products').where('id', id).update(values)
      return this.offer(id)
    }
    const [newId] = await db.table('supplier_products').insert(values)
    return this.offer(newId)
  }

  orders() {
    return db
      .from('purchase_orders as o')
      .join('suppliers as s', 's.id', 'o.supplier_id')
      .select('o.*', 's.name as supplier_name')
      .orderBy('o.id', 'desc')
  }

  async order(id: number) {
    validId(id, 'Commande')
    const order = await this.orders().where('o.id', id).first()
    if (!order) notFound('Commande')
    const lines = await db.from('purchase_order_lines').where('order_id', id).orderBy('id')
    return {
      ...order,
      lines,
      total_cents: lines.reduce((total, line) => total + line.quantity * line.price_cents, 0),
    }
  }

  async createOrder(data: {
    supplierId: number
    lines: { productId: number; quantity: number }[]
  }) {
    if (new Set(data.lines.map((line) => line.productId)).size !== data.lines.length) {
      conflict('Un produit ne peut apparaître qu’une fois dans une commande')
    }
    const id = await db.transaction(async (trx) => {
      const supplier = await trx.from('suppliers').where('id', data.supplierId).first()
      if (!supplier) notFound('Fournisseur')
      const offers = await trx
        .from('supplier_products as sp')
        .join('products as p', 'p.id', 'sp.product_id')
        .where('sp.supplier_id', data.supplierId)
        .whereIn(
          'sp.product_id',
          data.lines.map((line) => line.productId)
        )
        .select('sp.product_id', 'sp.reference', 'sp.price_cents', 'p.name')
      if (offers.length !== data.lines.length)
        conflict('Produit absent du mercurial du fournisseur')
      const [orderId] = await trx.table('purchase_orders').insert({ supplier_id: data.supplierId })
      await trx.table('purchase_order_lines').insert(
        data.lines.map((line) => {
          const offer = offers.find((item) => item.product_id === line.productId)!
          return {
            order_id: orderId,
            product_id: line.productId,
            product_name: offer.name,
            reference: offer.reference,
            quantity: line.quantity,
            price_cents: offer.price_cents,
          }
        })
      )
      return orderId
    })
    return this.order(id)
  }

  async changeOrderStatus(id: number, status: 'received' | 'cancelled') {
    validId(id, 'Commande')
    await db.transaction(async (trx) => {
      const order = await trx.from('purchase_orders').where('id', id).first()
      if (!order) notFound('Commande')
      if (order.status !== 'pending') conflict('Cette commande ne peut plus être modifiée')
      const updated = await trx
        .from('purchase_orders')
        .where('id', id)
        .where('status', 'pending')
        .update({
          status,
          received_at: status === 'received' ? new Date() : null,
        })
      if (!updated) conflict('Cette commande ne peut plus être modifiée')
      if (status === 'received') {
        const lines = await trx.from('purchase_order_lines').where('order_id', id)
        for (const line of lines) {
          const updatedProduct = await trx
            .from('products')
            .where('id', line.product_id)
            .where('stock', '<=', 1000000000 - line.quantity)
            .increment('stock', line.quantity)
          if (!updatedProduct) conflict('La réception dépasse le stock maximal autorisé')
        }
      }
    })
    return this.order(id)
  }
}

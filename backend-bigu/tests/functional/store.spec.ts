import { test } from '@japa/runner'
import type { ApiResponse } from '@japa/api-client'
import testUtils from '@adonisjs/core/services/test_utils'

async function check(request: PromiseLike<ApiResponse>, status: number) {
  const response = await request
  response.assertStatus(status)
  return response
}

test.group('Magasin et commandes fournisseurs', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  test('réceptionne une commande une seule fois et conserve son prix', async ({
    client,
    assert,
  }) => {
    const productResponse = await check(
      client.post('/api/v1/products').json({ name: 'Café', sku: 'CAFE' }),
      201
    )
    const supplierResponse = await check(
      client.post('/api/v1/suppliers').json({ name: 'Grossiste' }),
      201
    )
    const product = productResponse.body()
    const supplier = supplierResponse.body()
    const offerResponse = await check(
      client.post('/api/v1/offers').json({
        supplierId: supplier.id,
        productId: product.id,
        reference: 'REF',
        priceCents: 725,
      }),
      201
    )
    const orderResponse = await check(
      client.post('/api/v1/orders').json({
        supplierId: supplier.id,
        lines: [{ productId: product.id, quantity: 3 }],
      }),
      201
    )
    const offer = offerResponse.body()
    const order = orderResponse.body()
    assert.equal(order.total_cents, 2175)
    await check(
      client.put(`/api/v1/offers/${offer.id}`).json({
        supplierId: supplier.id,
        productId: product.id,
        reference: 'NEW',
        priceCents: 999,
      }),
      200
    )
    const received = await check(client.post(`/api/v1/orders/${order.id}/receive`), 200)
    assert.equal(received.body().status, 'received')
    assert.equal(received.body().lines[0].price_cents, 725)
    assert.equal(received.body().lines[0].reference, 'REF')
    await check(client.post(`/api/v1/orders/${order.id}/receive`), 409)
    const stock = await client.get(`/api/v1/products/${product.id}`)
    assert.equal(stock.body().stock, 3)
  })

  test('refuse les commandes invalides et ne réceptionne pas les commandes annulées', async ({
    client,
    assert,
  }) => {
    const productResponse = await check(
      client.post('/api/v1/products').json({ name: 'Thé', sku: 'THE' }),
      201
    )
    const supplierResponse = await check(
      client.post('/api/v1/suppliers').json({ name: 'Vendeur' }),
      201
    )
    const product = productResponse.body()
    const supplier = supplierResponse.body()
    await check(client.post('/api/v1/orders').json({ supplierId: supplier.id, lines: [] }), 422)
    await check(
      client.post('/api/v1/orders').json({
        supplierId: supplier.id,
        lines: [{ productId: product.id, quantity: 1 }],
      }),
      409
    )
    await check(client.put(`/api/v1/products/${product.id}/stock`).json({ stock: -1 }), 422)
    await check(client.put('/api/v1/products/0').json({ name: 'X', sku: 'X' }), 404)
    await check(client.get('/api/v1/products/not-a-number'), 404)
    await check(
      client.post('/api/v1/offers').json({
        supplierId: supplier.id,
        productId: product.id,
        reference: 'THE',
        priceCents: 300,
      }),
      201
    )
    const orderResponse = await check(
      client.post('/api/v1/orders').json({
        supplierId: supplier.id,
        lines: [{ productId: product.id, quantity: 2 }],
      }),
      201
    )
    const order = orderResponse.body()
    await check(client.post(`/api/v1/orders/${order.id}/cancel`), 200)
    await check(client.post(`/api/v1/orders/${order.id}/receive`), 409)
    const stock = await client.get(`/api/v1/products/${product.id}`)
    assert.equal(stock.body().stock, 0)
  })

  test('annule toute réception qui dépasserait le stock maximal', async ({ client, assert }) => {
    const productResponse = await check(
      client.post('/api/v1/products').json({ name: 'Lait', sku: 'LAIT' }),
      201
    )
    const supplierResponse = await check(
      client.post('/api/v1/suppliers').json({ name: 'Vendeur' }),
      201
    )
    const product = productResponse.body()
    const supplier = supplierResponse.body()
    await check(client.put(`/api/v1/products/${product.id}/stock`).json({ stock: 1000000000 }), 200)
    await check(
      client.post('/api/v1/offers').json({
        supplierId: supplier.id,
        productId: product.id,
        reference: 'LAIT',
        priceCents: 100,
      }),
      201
    )
    const orderResponse = await check(
      client.post('/api/v1/orders').json({
        supplierId: supplier.id,
        lines: [{ productId: product.id, quantity: 1 }],
      }),
      201
    )
    const order = orderResponse.body()
    await check(client.post(`/api/v1/orders/${order.id}/receive`), 409)
    const currentOrder = await client.get(`/api/v1/orders/${order.id}`)
    const stock = await client.get(`/api/v1/products/${product.id}`)
    assert.equal(currentOrder.body().status, 'pending')
    assert.equal(stock.body().stock, 1000000000)
  })

  test('le back-office affiche les données et permet de créer une commande multi-lignes', async ({
    client,
    assert,
  }) => {
    const supplierResponse = await check(
      client.post('/api/v1/suppliers').json({ name: 'Fournisseur <test>' }),
      201
    )
    const firstResponse = await check(
      client.post('/api/v1/products').json({ name: 'Pomme', sku: 'POM' }),
      201
    )
    const secondResponse = await check(
      client.post('/api/v1/products').json({ name: 'Poire', sku: 'POI' }),
      201
    )
    const supplier = supplierResponse.body()
    const first = firstResponse.body()
    const second = secondResponse.body()
    for (const product of [first, second]) {
      await check(
        client.post('/api/v1/offers').json({
          supplierId: supplier.id,
          productId: product.id,
          reference: product.sku,
          priceCents: 200,
        }),
        201
      )
    }
    const page = await check(client.get('/admin'), 200)
    assert.include(page.text(), 'Fournisseur &lt;test&gt;')
    const invalid = await check(
      client.post('/admin/products').form({ name: '', sku: 'INVALID' }),
      422
    )
    assert.include(invalid.text(), 'Impossible de traiter la demande')
    await check(
      client.post('/admin/suppliers').form({ name: 'Sans e-mail', email: '' }).redirects(0),
      302
    )
    const newOrderPage = await check(client.get(`/admin/orders/new?supplierId=${supplier.id}`), 200)
    assert.include(newOrderPage.text(), 'Pomme')
    await check(
      client
        .post('/admin/orders')
        .form({
          supplierId: supplier.id,
          [`quantity_${first.id}`]: 2,
          [`quantity_${second.id}`]: 3,
        })
        .redirects(0),
      302
    )
    const ordersResponse = await client.get('/api/v1/orders')
    const orders = ordersResponse.body()
    const orderResponse = await client.get(`/api/v1/orders/${orders[0].id}`)
    const order = orderResponse.body()
    assert.lengthOf(order.lines, 2)
    assert.equal(order.total_cents, 1000)
    const details = await check(client.get(`/admin/orders/${order.id}`), 200)
    assert.include(details.text(), 'Pomme')
    await check(client.post(`/admin/orders/${order.id}/receive`).redirects(0), 302)
    const updatedFirst = await check(client.get(`/api/v1/products/${first.id}`), 200)
    const updatedSecond = await check(client.get(`/api/v1/products/${second.id}`), 200)
    assert.equal(updatedFirst.body().stock, 2)
    assert.equal(updatedSecond.body().stock, 3)
  })
})

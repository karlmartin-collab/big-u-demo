import type { HttpContext } from '@adonisjs/core/http'
import StoreService from '#services/store_service'
import {
  offerValidator,
  orderValidator,
  productValidator,
  stockValidator,
  storeValidator,
  supplierValidator,
} from '#validators/store'

const service = new StoreService()

export default class BackofficeController {
  async index({ view }: HttpContext) {
    const [store, products, suppliers, offers, orders] = await Promise.all([
      service.store(),
      service.products(),
      service.suppliers(),
      service.offers(),
      service.orders(),
    ])
    return view.render('backoffice', {
      title: 'Administration',
      store,
      products,
      suppliers,
      offers,
      orders,
    })
  }

  async updateStore({ request, response }: HttpContext) {
    const data = await request.validateUsing(storeValidator)
    await service.updateStore(data.name)
    return response.redirect('/admin#magasin')
  }

  async saveProduct({ request, response, params }: HttpContext) {
    await service.saveProduct(
      await request.validateUsing(productValidator),
      params.id ? Number(params.id) : undefined
    )
    return response.redirect('/admin#produits')
  }

  async updateStock({ request, response, params }: HttpContext) {
    const data = await request.validateUsing(stockValidator)
    await service.setStock(Number(params.id), data.stock)
    return response.redirect('/admin#produits')
  }

  async saveSupplier({ request, response, params }: HttpContext) {
    await service.saveSupplier(
      await request.validateUsing(supplierValidator),
      params.id ? Number(params.id) : undefined
    )
    return response.redirect('/admin#fournisseurs')
  }

  async saveOffer({ request, response, params }: HttpContext) {
    await service.saveOffer(
      await request.validateUsing(offerValidator),
      params.id ? Number(params.id) : undefined
    )
    return response.redirect('/admin#mercurial')
  }

  async newOrder({ request, view }: HttpContext) {
    const suppliers = await service.suppliers()
    const supplierId = Number(request.input('supplierId')) || undefined
    if (supplierId) await service.supplier(supplierId)
    const offers = supplierId ? await service.offers(supplierId) : []
    return view.render('new_order', { title: 'Nouvelle commande', suppliers, supplierId, offers })
  }

  async createOrder({ request, response }: HttpContext) {
    const supplierId = request.input('supplierId')
    const offers = await service.offers(Number(supplierId))
    const lines = offers
      .map((offer) => ({
        productId: offer.product_id,
        quantity: request.input(`quantity_${offer.product_id}`),
      }))
      .filter((line) => line.quantity !== undefined && line.quantity !== '')
    const data = await orderValidator.validate({ supplierId, lines })
    const order = await service.createOrder(data)
    return response.redirect(`/admin/orders/${order.id}`)
  }

  async order({ params, view }: HttpContext) {
    return view.render('order', {
      title: 'Commande',
      order: await service.order(Number(params.id)),
    })
  }

  async receiveOrder({ params, response }: HttpContext) {
    await service.changeOrderStatus(Number(params.id), 'received')
    return response.redirect(`/admin/orders/${params.id}`)
  }

  async cancelOrder({ params, response }: HttpContext) {
    await service.changeOrderStatus(Number(params.id), 'cancelled')
    return response.redirect(`/admin/orders/${params.id}`)
  }
}

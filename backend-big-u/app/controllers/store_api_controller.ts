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

export default class StoreApiController {
  showStore() {
    return service.store()
  }

  async updateStore({ request }: HttpContext) {
    const data = await request.validateUsing(storeValidator)
    return service.updateStore(data.name)
  }

  products() {
    return service.products()
  }

  product({ params }: HttpContext) {
    return service.product(Number(params.id))
  }

  async createProduct({ request, response }: HttpContext) {
    const product = await service.saveProduct(await request.validateUsing(productValidator))
    return response.created(product)
  }

  async updateProduct({ request, params }: HttpContext) {
    return service.saveProduct(await request.validateUsing(productValidator), Number(params.id))
  }

  async updateStock({ request, params }: HttpContext) {
    const data = await request.validateUsing(stockValidator)
    return service.setStock(Number(params.id), data.stock)
  }

  suppliers() {
    return service.suppliers()
  }

  supplier({ params }: HttpContext) {
    return service.supplier(Number(params.id))
  }

  async createSupplier({ request, response }: HttpContext) {
    const supplier = await service.saveSupplier(await request.validateUsing(supplierValidator))
    return response.created(supplier)
  }

  async updateSupplier({ request, params }: HttpContext) {
    return service.saveSupplier(await request.validateUsing(supplierValidator), Number(params.id))
  }

  offers() {
    return service.offers()
  }

  offer({ params }: HttpContext) {
    return service.offer(Number(params.id))
  }

  async createOffer({ request, response }: HttpContext) {
    const offer = await service.saveOffer(await request.validateUsing(offerValidator))
    return response.created(offer)
  }

  async updateOffer({ request, params }: HttpContext) {
    return service.saveOffer(await request.validateUsing(offerValidator), Number(params.id))
  }

  orders() {
    return service.orders()
  }

  order({ params }: HttpContext) {
    return service.order(Number(params.id))
  }

  async createOrder({ request, response }: HttpContext) {
    const order = await service.createOrder(await request.validateUsing(orderValidator))
    return response.created(order)
  }

  receiveOrder({ params }: HttpContext) {
    return service.changeOrderStatus(Number(params.id), 'received')
  }

  cancelOrder({ params }: HttpContext) {
    return service.changeOrderStatus(Number(params.id), 'cancelled')
  }
}

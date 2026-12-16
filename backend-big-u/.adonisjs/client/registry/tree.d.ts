/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    newAccount: {
      store: typeof routes['auth.new_account.store']
    }
    accessTokens: {
      store: typeof routes['auth.access_tokens.store']
    }
  }
  profile: {
    profile: {
      show: typeof routes['profile.profile.show']
    }
    accessTokens: {
      destroy: typeof routes['profile.access_tokens.destroy']
    }
  }
  storeApi: {
    showStore: typeof routes['store_api.show_store']
    updateStore: typeof routes['store_api.update_store']
    products: typeof routes['store_api.products']
    createProduct: typeof routes['store_api.create_product']
    product: typeof routes['store_api.product']
    updateProduct: typeof routes['store_api.update_product']
    updateStock: typeof routes['store_api.update_stock']
    suppliers: typeof routes['store_api.suppliers']
    createSupplier: typeof routes['store_api.create_supplier']
    supplier: typeof routes['store_api.supplier']
    updateSupplier: typeof routes['store_api.update_supplier']
    offers: typeof routes['store_api.offers']
    createOffer: typeof routes['store_api.create_offer']
    offer: typeof routes['store_api.offer']
    updateOffer: typeof routes['store_api.update_offer']
    orders: typeof routes['store_api.orders']
    createOrder: typeof routes['store_api.create_order']
    order: typeof routes['store_api.order']
    receiveOrder: typeof routes['store_api.receive_order']
    cancelOrder: typeof routes['store_api.cancel_order']
  }
  backoffice: {
    index: typeof routes['backoffice.index']
    updateStore: typeof routes['backoffice.update_store']
    updateStock: typeof routes['backoffice.update_stock']
    newOrder: typeof routes['backoffice.new_order']
    createOrder: typeof routes['backoffice.create_order']
    order: typeof routes['backoffice.order']
    receiveOrder: typeof routes['backoffice.receive_order']
    cancelOrder: typeof routes['backoffice.cancel_order']
  }
  admin: {
    products: {
      create: typeof routes['admin.products.create']
      update: typeof routes['admin.products.update']
    }
    suppliers: {
      create: typeof routes['admin.suppliers.create']
      update: typeof routes['admin.suppliers.update']
    }
    offers: {
      create: typeof routes['admin.offers.create']
      update: typeof routes['admin.offers.update']
    }
  }
}

import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.store': { paramsTuple?: []; params?: {} }
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'profile.access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'store_api.show_store': { paramsTuple?: []; params?: {} }
    'store_api.update_store': { paramsTuple?: []; params?: {} }
    'store_api.products': { paramsTuple?: []; params?: {} }
    'store_api.create_product': { paramsTuple?: []; params?: {} }
    'store_api.product': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.update_product': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.update_stock': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.suppliers': { paramsTuple?: []; params?: {} }
    'store_api.create_supplier': { paramsTuple?: []; params?: {} }
    'store_api.supplier': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.update_supplier': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.offers': { paramsTuple?: []; params?: {} }
    'store_api.create_offer': { paramsTuple?: []; params?: {} }
    'store_api.offer': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.update_offer': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.orders': { paramsTuple?: []; params?: {} }
    'store_api.create_order': { paramsTuple?: []; params?: {} }
    'store_api.order': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.receive_order': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.cancel_order': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'backoffice.index': { paramsTuple?: []; params?: {} }
    'backoffice.update_store': { paramsTuple?: []; params?: {} }
    'admin.products.create': { paramsTuple?: []; params?: {} }
    'admin.products.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'backoffice.update_stock': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.suppliers.create': { paramsTuple?: []; params?: {} }
    'admin.suppliers.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.offers.create': { paramsTuple?: []; params?: {} }
    'admin.offers.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'backoffice.new_order': { paramsTuple?: []; params?: {} }
    'backoffice.create_order': { paramsTuple?: []; params?: {} }
    'backoffice.order': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'backoffice.receive_order': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'backoffice.cancel_order': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  GET: {
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'store_api.show_store': { paramsTuple?: []; params?: {} }
    'store_api.products': { paramsTuple?: []; params?: {} }
    'store_api.product': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.suppliers': { paramsTuple?: []; params?: {} }
    'store_api.supplier': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.offers': { paramsTuple?: []; params?: {} }
    'store_api.offer': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.orders': { paramsTuple?: []; params?: {} }
    'store_api.order': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'backoffice.index': { paramsTuple?: []; params?: {} }
    'backoffice.new_order': { paramsTuple?: []; params?: {} }
    'backoffice.order': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'store_api.show_store': { paramsTuple?: []; params?: {} }
    'store_api.products': { paramsTuple?: []; params?: {} }
    'store_api.product': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.suppliers': { paramsTuple?: []; params?: {} }
    'store_api.supplier': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.offers': { paramsTuple?: []; params?: {} }
    'store_api.offer': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.orders': { paramsTuple?: []; params?: {} }
    'store_api.order': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'backoffice.index': { paramsTuple?: []; params?: {} }
    'backoffice.new_order': { paramsTuple?: []; params?: {} }
    'backoffice.order': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.store': { paramsTuple?: []; params?: {} }
    'profile.access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'store_api.create_product': { paramsTuple?: []; params?: {} }
    'store_api.create_supplier': { paramsTuple?: []; params?: {} }
    'store_api.create_offer': { paramsTuple?: []; params?: {} }
    'store_api.create_order': { paramsTuple?: []; params?: {} }
    'store_api.receive_order': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.cancel_order': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'backoffice.update_store': { paramsTuple?: []; params?: {} }
    'admin.products.create': { paramsTuple?: []; params?: {} }
    'admin.products.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'backoffice.update_stock': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.suppliers.create': { paramsTuple?: []; params?: {} }
    'admin.suppliers.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.offers.create': { paramsTuple?: []; params?: {} }
    'admin.offers.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'backoffice.create_order': { paramsTuple?: []; params?: {} }
    'backoffice.receive_order': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'backoffice.cancel_order': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PUT: {
    'store_api.update_store': { paramsTuple?: []; params?: {} }
    'store_api.update_product': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.update_stock': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.update_supplier': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store_api.update_offer': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}
/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
  'auth.new_account.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/signup',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"signup"]],
    types: placeholder as Registry['auth.new_account.store']['types'],
  },
  'auth.access_tokens.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/login',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"login"]],
    types: placeholder as Registry['auth.access_tokens.store']['types'],
  },
  'profile.profile.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/account/profile',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"profile"]],
    types: placeholder as Registry['profile.profile.show']['types'],
  },
  'profile.access_tokens.destroy': {
    methods: ["POST"],
    pattern: '/api/v1/account/logout',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"logout"]],
    types: placeholder as Registry['profile.access_tokens.destroy']['types'],
  },
  'store_api.show_store': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/store',
    tokens: [[0,"api"],[0,"v1"],[0,"store"]],
    types: placeholder as Registry['store_api.show_store']['types'],
  },
  'store_api.update_store': {
    methods: ["PUT"],
    pattern: '/api/v1/store',
    tokens: [[0,"api"],[0,"v1"],[0,"store"]],
    types: placeholder as Registry['store_api.update_store']['types'],
  },
  'store_api.products': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/products',
    tokens: [[0,"api"],[0,"v1"],[0,"products"]],
    types: placeholder as Registry['store_api.products']['types'],
  },
  'store_api.create_product': {
    methods: ["POST"],
    pattern: '/api/v1/products',
    tokens: [[0,"api"],[0,"v1"],[0,"products"]],
    types: placeholder as Registry['store_api.create_product']['types'],
  },
  'store_api.product': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/products/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"products"],[1,"id"]],
    types: placeholder as Registry['store_api.product']['types'],
  },
  'store_api.update_product': {
    methods: ["PUT"],
    pattern: '/api/v1/products/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"products"],[1,"id"]],
    types: placeholder as Registry['store_api.update_product']['types'],
  },
  'store_api.update_stock': {
    methods: ["PUT"],
    pattern: '/api/v1/products/:id/stock',
    tokens: [[0,"api"],[0,"v1"],[0,"products"],[1,"id"],[0,"stock"]],
    types: placeholder as Registry['store_api.update_stock']['types'],
  },
  'store_api.suppliers': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/suppliers',
    tokens: [[0,"api"],[0,"v1"],[0,"suppliers"]],
    types: placeholder as Registry['store_api.suppliers']['types'],
  },
  'store_api.create_supplier': {
    methods: ["POST"],
    pattern: '/api/v1/suppliers',
    tokens: [[0,"api"],[0,"v1"],[0,"suppliers"]],
    types: placeholder as Registry['store_api.create_supplier']['types'],
  },
  'store_api.supplier': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/suppliers/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"suppliers"],[1,"id"]],
    types: placeholder as Registry['store_api.supplier']['types'],
  },
  'store_api.update_supplier': {
    methods: ["PUT"],
    pattern: '/api/v1/suppliers/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"suppliers"],[1,"id"]],
    types: placeholder as Registry['store_api.update_supplier']['types'],
  },
  'store_api.offers': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/offers',
    tokens: [[0,"api"],[0,"v1"],[0,"offers"]],
    types: placeholder as Registry['store_api.offers']['types'],
  },
  'store_api.create_offer': {
    methods: ["POST"],
    pattern: '/api/v1/offers',
    tokens: [[0,"api"],[0,"v1"],[0,"offers"]],
    types: placeholder as Registry['store_api.create_offer']['types'],
  },
  'store_api.offer': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/offers/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"offers"],[1,"id"]],
    types: placeholder as Registry['store_api.offer']['types'],
  },
  'store_api.update_offer': {
    methods: ["PUT"],
    pattern: '/api/v1/offers/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"offers"],[1,"id"]],
    types: placeholder as Registry['store_api.update_offer']['types'],
  },
  'store_api.orders': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/orders',
    tokens: [[0,"api"],[0,"v1"],[0,"orders"]],
    types: placeholder as Registry['store_api.orders']['types'],
  },
  'store_api.create_order': {
    methods: ["POST"],
    pattern: '/api/v1/orders',
    tokens: [[0,"api"],[0,"v1"],[0,"orders"]],
    types: placeholder as Registry['store_api.create_order']['types'],
  },
  'store_api.order': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/orders/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"orders"],[1,"id"]],
    types: placeholder as Registry['store_api.order']['types'],
  },
  'store_api.receive_order': {
    methods: ["POST"],
    pattern: '/api/v1/orders/:id/receive',
    tokens: [[0,"api"],[0,"v1"],[0,"orders"],[1,"id"],[0,"receive"]],
    types: placeholder as Registry['store_api.receive_order']['types'],
  },
  'store_api.cancel_order': {
    methods: ["POST"],
    pattern: '/api/v1/orders/:id/cancel',
    tokens: [[0,"api"],[0,"v1"],[0,"orders"],[1,"id"],[0,"cancel"]],
    types: placeholder as Registry['store_api.cancel_order']['types'],
  },
  'backoffice.index': {
    methods: ["GET","HEAD"],
    pattern: '/admin',
    tokens: [[0,"admin"]],
    types: placeholder as Registry['backoffice.index']['types'],
  },
  'backoffice.update_store': {
    methods: ["POST"],
    pattern: '/admin/store',
    tokens: [[0,"admin"],[0,"store"]],
    types: placeholder as Registry['backoffice.update_store']['types'],
  },
  'admin.products.create': {
    methods: ["POST"],
    pattern: '/admin/products',
    tokens: [[0,"admin"],[0,"products"]],
    types: placeholder as Registry['admin.products.create']['types'],
  },
  'admin.products.update': {
    methods: ["POST"],
    pattern: '/admin/products/:id',
    tokens: [[0,"admin"],[0,"products"],[1,"id"]],
    types: placeholder as Registry['admin.products.update']['types'],
  },
  'backoffice.update_stock': {
    methods: ["POST"],
    pattern: '/admin/products/:id/stock',
    tokens: [[0,"admin"],[0,"products"],[1,"id"],[0,"stock"]],
    types: placeholder as Registry['backoffice.update_stock']['types'],
  },
  'admin.suppliers.create': {
    methods: ["POST"],
    pattern: '/admin/suppliers',
    tokens: [[0,"admin"],[0,"suppliers"]],
    types: placeholder as Registry['admin.suppliers.create']['types'],
  },
  'admin.suppliers.update': {
    methods: ["POST"],
    pattern: '/admin/suppliers/:id',
    tokens: [[0,"admin"],[0,"suppliers"],[1,"id"]],
    types: placeholder as Registry['admin.suppliers.update']['types'],
  },
  'admin.offers.create': {
    methods: ["POST"],
    pattern: '/admin/offers',
    tokens: [[0,"admin"],[0,"offers"]],
    types: placeholder as Registry['admin.offers.create']['types'],
  },
  'admin.offers.update': {
    methods: ["POST"],
    pattern: '/admin/offers/:id',
    tokens: [[0,"admin"],[0,"offers"],[1,"id"]],
    types: placeholder as Registry['admin.offers.update']['types'],
  },
  'backoffice.new_order': {
    methods: ["GET","HEAD"],
    pattern: '/admin/orders/new',
    tokens: [[0,"admin"],[0,"orders"],[0,"new"]],
    types: placeholder as Registry['backoffice.new_order']['types'],
  },
  'backoffice.create_order': {
    methods: ["POST"],
    pattern: '/admin/orders',
    tokens: [[0,"admin"],[0,"orders"]],
    types: placeholder as Registry['backoffice.create_order']['types'],
  },
  'backoffice.order': {
    methods: ["GET","HEAD"],
    pattern: '/admin/orders/:id',
    tokens: [[0,"admin"],[0,"orders"],[1,"id"]],
    types: placeholder as Registry['backoffice.order']['types'],
  },
  'backoffice.receive_order': {
    methods: ["POST"],
    pattern: '/admin/orders/:id/receive',
    tokens: [[0,"admin"],[0,"orders"],[1,"id"],[0,"receive"]],
    types: placeholder as Registry['backoffice.receive_order']['types'],
  },
  'backoffice.cancel_order': {
    methods: ["POST"],
    pattern: '/admin/orders/:id/cancel',
    tokens: [[0,"admin"],[0,"orders"],[1,"id"],[0,"cancel"]],
    types: placeholder as Registry['backoffice.cancel_order']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}

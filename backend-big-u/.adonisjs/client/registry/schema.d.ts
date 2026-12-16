/* eslint-disable prettier/prettier */
/// <reference path="../manifest.d.ts" />

import type { ExtractBody, ExtractErrorResponse, ExtractQuery, ExtractQueryForGet, ExtractRawResponse, ExtractResponse, Method, PathWithRegistry, PatternsByMethod, RouteWithRegistry } from '@tuyau/core/types'
import type { InferInput, SimpleError } from '@vinejs/vine/types'
import type { routes } from './index.ts'

export type ParamValue = string | number | bigint | boolean

export interface Registry {
  'auth.new_account.store': {
    methods: ["POST"]
    pattern: '/api/v1/auth/signup'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user').signupValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/user').signupValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.access_tokens.store': {
    methods: ["POST"]
    pattern: '/api/v1/auth/login'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user').loginValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/user').loginValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/access_tokens_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/access_tokens_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/access_tokens_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'profile.profile.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/account/profile'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/profile_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/profile_controller').default['show']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/profile_controller').default['show']>>>
    }
  }
  'profile.access_tokens.destroy': {
    methods: ["POST"]
    pattern: '/api/v1/account/logout'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/access_tokens_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/access_tokens_controller').default['destroy']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/access_tokens_controller').default['destroy']>>>
    }
  }
  'store_api.show_store': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/store'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['showStore']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['showStore']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['showStore']>>>
    }
  }
  'store_api.update_store': {
    methods: ["PUT"]
    pattern: '/api/v1/store'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').storeValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/store').storeValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateStore']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateStore']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateStore']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'store_api.products': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/products'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['products']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['products']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['products']>>>
    }
  }
  'store_api.create_product': {
    methods: ["POST"]
    pattern: '/api/v1/products'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').productValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/store').productValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['createProduct']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['createProduct']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['createProduct']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'store_api.product': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/products/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['product']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['product']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['product']>>>
    }
  }
  'store_api.update_product': {
    methods: ["PUT"]
    pattern: '/api/v1/products/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').productValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').productValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateProduct']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateProduct']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateProduct']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'store_api.update_stock': {
    methods: ["PUT"]
    pattern: '/api/v1/products/:id/stock'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').stockValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').stockValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateStock']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateStock']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateStock']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'store_api.suppliers': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/suppliers'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['suppliers']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['suppliers']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['suppliers']>>>
    }
  }
  'store_api.create_supplier': {
    methods: ["POST"]
    pattern: '/api/v1/suppliers'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').supplierValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/store').supplierValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['createSupplier']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['createSupplier']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['createSupplier']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'store_api.supplier': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/suppliers/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['supplier']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['supplier']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['supplier']>>>
    }
  }
  'store_api.update_supplier': {
    methods: ["PUT"]
    pattern: '/api/v1/suppliers/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').supplierValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').supplierValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateSupplier']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateSupplier']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateSupplier']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'store_api.offers': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/offers'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['offers']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['offers']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['offers']>>>
    }
  }
  'store_api.create_offer': {
    methods: ["POST"]
    pattern: '/api/v1/offers'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').offerValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/store').offerValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['createOffer']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['createOffer']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['createOffer']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'store_api.offer': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/offers/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['offer']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['offer']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['offer']>>>
    }
  }
  'store_api.update_offer': {
    methods: ["PUT"]
    pattern: '/api/v1/offers/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').offerValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').offerValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateOffer']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateOffer']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['updateOffer']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'store_api.orders': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/orders'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['orders']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['orders']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['orders']>>>
    }
  }
  'store_api.create_order': {
    methods: ["POST"]
    pattern: '/api/v1/orders'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').orderValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/store').orderValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['createOrder']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['createOrder']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['createOrder']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'store_api.order': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/orders/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['order']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['order']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['order']>>>
    }
  }
  'store_api.receive_order': {
    methods: ["POST"]
    pattern: '/api/v1/orders/:id/receive'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['receiveOrder']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['receiveOrder']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['receiveOrder']>>>
    }
  }
  'store_api.cancel_order': {
    methods: ["POST"]
    pattern: '/api/v1/orders/:id/cancel'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['cancelOrder']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['cancelOrder']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/store_api_controller').default['cancelOrder']>>>
    }
  }
  'backoffice.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['index']>>>
    }
  }
  'backoffice.update_store': {
    methods: ["POST"]
    pattern: '/admin/store'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').storeValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/store').storeValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['updateStore']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['updateStore']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['updateStore']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.products.create': {
    methods: ["POST"]
    pattern: '/admin/products'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').productValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/store').productValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveProduct']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveProduct']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveProduct']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.products.update': {
    methods: ["POST"]
    pattern: '/admin/products/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').productValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').productValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveProduct']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveProduct']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveProduct']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'backoffice.update_stock': {
    methods: ["POST"]
    pattern: '/admin/products/:id/stock'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').stockValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').stockValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['updateStock']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['updateStock']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['updateStock']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.suppliers.create': {
    methods: ["POST"]
    pattern: '/admin/suppliers'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').supplierValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/store').supplierValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveSupplier']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveSupplier']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveSupplier']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.suppliers.update': {
    methods: ["POST"]
    pattern: '/admin/suppliers/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').supplierValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').supplierValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveSupplier']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveSupplier']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveSupplier']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.offers.create': {
    methods: ["POST"]
    pattern: '/admin/offers'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').offerValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/store').offerValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveOffer']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveOffer']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveOffer']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.offers.update': {
    methods: ["POST"]
    pattern: '/admin/offers/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').offerValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/store').offerValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveOffer']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveOffer']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['saveOffer']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'backoffice.new_order': {
    methods: ["GET","HEAD"]
    pattern: '/admin/orders/new'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['newOrder']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['newOrder']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['newOrder']>>>
    }
  }
  'backoffice.create_order': {
    methods: ["POST"]
    pattern: '/admin/orders'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/store').orderValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/store').orderValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['createOrder']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['createOrder']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['createOrder']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'backoffice.order': {
    methods: ["GET","HEAD"]
    pattern: '/admin/orders/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['order']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['order']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['order']>>>
    }
  }
  'backoffice.receive_order': {
    methods: ["POST"]
    pattern: '/admin/orders/:id/receive'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['receiveOrder']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['receiveOrder']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['receiveOrder']>>>
    }
  }
  'backoffice.cancel_order': {
    methods: ["POST"]
    pattern: '/admin/orders/:id/cancel'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['cancelOrder']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['cancelOrder']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/backoffice_controller').default['cancelOrder']>>>
    }
  }
}

export namespace Route {
  export type Request<Name extends keyof typeof routes> = RouteWithRegistry.Request<typeof routes, Name>
  export type Response<Name extends keyof typeof routes> = RouteWithRegistry.Response<typeof routes, Name>
  export type Params<Name extends keyof typeof routes> = RouteWithRegistry.Params<typeof routes, Name>
  export type Body<Name extends keyof typeof routes> = RouteWithRegistry.Body<typeof routes, Name>
  export type Query<Name extends keyof typeof routes> = RouteWithRegistry.Query<typeof routes, Name>
  export type Error<Name extends keyof typeof routes> = RouteWithRegistry.Error<typeof routes, Name>
}

export namespace Path {
  export type Request<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Request<typeof routes, M, P>
  export type Response<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Response<typeof routes, M, P>
  export type Params<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Params<typeof routes, M, P>
  export type Body<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Body<typeof routes, M, P>
  export type Query<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Query<typeof routes, M, P>
  export type Error<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Error<typeof routes, M, P>
}

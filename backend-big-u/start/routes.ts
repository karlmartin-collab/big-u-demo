/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'

const StoreApiController = () => import('#controllers/store_api_controller')
const BackofficeController = () => import('#controllers/backoffice_controller')

router.get('/', () => {
  return { hello: 'world' }
})

router
  .group(() => {
    router
      .group(() => {
        router.post('signup', [controllers.NewAccount, 'store'])
        router.post('login', [controllers.AccessTokens, 'store'])
      })
      .prefix('auth')
      .as('auth')

    router
      .group(() => {
        router.get('profile', [controllers.Profile, 'show'])
        router.post('logout', [controllers.AccessTokens, 'destroy'])
      })
      .prefix('account')
      .as('profile')
      .use(middleware.auth())
  })
  .prefix('/api/v1')

router
  .group(() => {
    router.get('store', [StoreApiController, 'showStore'])
    router.put('store', [StoreApiController, 'updateStore'])
    router.get('products', [StoreApiController, 'products'])
    router.post('products', [StoreApiController, 'createProduct'])
    router.get('products/:id', [StoreApiController, 'product'])
    router.put('products/:id', [StoreApiController, 'updateProduct'])
    router.put('products/:id/stock', [StoreApiController, 'updateStock'])
    router.get('suppliers', [StoreApiController, 'suppliers'])
    router.post('suppliers', [StoreApiController, 'createSupplier'])
    router.get('suppliers/:id', [StoreApiController, 'supplier'])
    router.put('suppliers/:id', [StoreApiController, 'updateSupplier'])
    router.get('offers', [StoreApiController, 'offers'])
    router.post('offers', [StoreApiController, 'createOffer'])
    router.get('offers/:id', [StoreApiController, 'offer'])
    router.put('offers/:id', [StoreApiController, 'updateOffer'])
    router.get('orders', [StoreApiController, 'orders'])
    router.post('orders', [StoreApiController, 'createOrder'])
    router.get('orders/:id', [StoreApiController, 'order'])
    router.post('orders/:id/receive', [StoreApiController, 'receiveOrder'])
    router.post('orders/:id/cancel', [StoreApiController, 'cancelOrder'])
  })
  .prefix('/api/v1')

router
  .group(() => {
    router.get('/', [BackofficeController, 'index'])
    router.post('/store', [BackofficeController, 'updateStore'])
    router.post('/products', [BackofficeController, 'saveProduct']).as('admin.products.create')
    router.post('/products/:id', [BackofficeController, 'saveProduct']).as('admin.products.update')
    router.post('/products/:id/stock', [BackofficeController, 'updateStock'])
    router.post('/suppliers', [BackofficeController, 'saveSupplier']).as('admin.suppliers.create')
    router
      .post('/suppliers/:id', [BackofficeController, 'saveSupplier'])
      .as('admin.suppliers.update')
    router.post('/offers', [BackofficeController, 'saveOffer']).as('admin.offers.create')
    router.post('/offers/:id', [BackofficeController, 'saveOffer']).as('admin.offers.update')
    router.get('/orders/new', [BackofficeController, 'newOrder'])
    router.post('/orders', [BackofficeController, 'createOrder'])
    router.get('/orders/:id', [BackofficeController, 'order'])
    router.post('/orders/:id/receive', [BackofficeController, 'receiveOrder'])
    router.post('/orders/:id/cancel', [BackofficeController, 'cancelOrder'])
  })
  .prefix('/admin')

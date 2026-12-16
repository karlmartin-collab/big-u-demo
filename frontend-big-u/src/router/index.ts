import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('@/views/Index.vue') },
    // { path: '/', redirect: { name: 'produits' } },
    {
      path: '/products',
      name: 'produits',
      component: () => import('@/views/PageProduits.vue'),
      meta: { title: 'Produits' },
    },
  ],
})

router.afterEach((to) => {
  if (typeof to.meta.title === 'string') document.title = to.meta.title
})

export default router

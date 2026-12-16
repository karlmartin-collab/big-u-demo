import { onMounted, onUnmounted, ref } from 'vue'

interface Produit {
  id: number
  name: string
  sku: string
  stock: number
}

function isProduit(value: unknown): value is Produit {
  if (typeof value !== 'object' || value === null) return false
  const produit = value as Record<string, unknown>
  return (
    typeof produit.id === 'number' &&
    typeof produit.name === 'string' &&
    typeof produit.sku === 'string' &&
    typeof produit.stock === 'number'
  )
}

export function useProduits() {
  const produits = ref<Produit[]>([])
  const chargement = ref(true)
  const erreur = ref('')
  let controller: AbortController | undefined

  async function charger() {
    controller?.abort()
    const request = new AbortController()
    controller = request
    chargement.value = true
    erreur.value = ''

    try {
      const apiUrl = import.meta.env.VITE_API_URL
      if (!apiUrl?.trim()) throw new Error('VITE_API_URL est absente du fichier .env.')

      const baseUrl = apiUrl.trim().replace(/\/+$/, '')
      const response = await fetch(`${baseUrl}/products`, { signal: request.signal })
      if (!response.ok) throw new Error(`Erreur de l'API (${response.status}).`)
      const data: unknown = await response.json()
      if (!Array.isArray(data) || !data.every(isProduit)) {
        throw new Error('La réponse de l’API est invalide.')
      }

      produits.value = data
    } catch (cause) {
      if (!request.signal.aborted) {
        erreur.value = cause instanceof Error ? cause.message : 'Erreur de chargement des produits.'
      }
    } finally {
      if (!request.signal.aborted) chargement.value = false
    }
  }

  onMounted(charger)
  onUnmounted(() => controller?.abort())

  return { produits, chargement, erreur, charger }
}

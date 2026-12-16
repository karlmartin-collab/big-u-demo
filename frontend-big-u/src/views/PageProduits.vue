<template>
  <VContainer class="py-8 py-md-12">
    <section>
      <h1 class="text-h4 font-weight-bold mb-2">Produits</h1>
      <p class="text-body-1 text-medium-emphasis mb-6">
        Retrouvez les produits et leur stock en magasin.
      </p>

      <VCard rounded="lg" border flat>
        <div v-if="chargement" class="pa-8 d-flex align-center ga-4" role="status">
          <VProgressCircular indeterminate color="primary" size="24" />
          <span>Chargement des produits…</span>
        </div>
        <div v-else-if="erreur" class="pa-6">
          <VAlert type="error" variant="tonal" :icon="false" role="alert">
            Impossible de charger les produits : {{ erreur }}
          </VAlert>
          <VBtn class="mt-4" color="primary" @click="charger">Réessayer</VBtn>
        </div>
        <p v-else-if="produits.length === 0" class="pa-8 text-medium-emphasis">
          Aucun produit disponible.
        </p>
        <VTable v-else>
          <thead>
            <tr>
              <th scope="col">Nom</th>
              <th scope="col">Référence</th>
              <th scope="col">Stock</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="produit in produits" :key="produit.id">
              <td class="font-weight-medium">{{ produit.name }}</td>
              <td>{{ produit.sku }}</td>
              <td>{{ produit.stock }}</td>
            </tr>
          </tbody>
        </VTable>
      </VCard>
    </section>
  </VContainer>
</template>

<script setup lang="ts">
import { useProduits } from '@/composables/useProduits'
import { VAlert, VBtn, VCard, VContainer, VProgressCircular, VTable } from 'vuetify/components'

const { produits, chargement, erreur, charger } = useProduits()
</script>

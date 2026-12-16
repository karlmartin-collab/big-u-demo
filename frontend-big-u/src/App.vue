<template>
  <VApp>
    <VAppBar flat border>
      <VContainer class="d-flex align-center py-0">
        <div>
          <div class="text-h6 font-weight-bold text-primary">Big U</div>
          <div class="text-caption text-medium-emphasis">Gestion du magasin</div>
        </div>
      </VContainer>
    </VAppBar>
    <VMain class="bg-background">
      <RouterView />
    </VMain>
  </VApp>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import { VApp, VAppBar, VContainer, VMain } from 'vuetify/components'
</script>

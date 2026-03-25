<script setup lang="ts">
import Connexion from '@/components/ConnexionForm.vue'
import artichaut from '@/assets/photo/artichaut.jpeg'
</script>

<template>
  <main class="min-h-screen flex">
    <div class="w-1/2 flex items-center justify-center bg-brand-fond">
      <Connexion />
    </div>
    <div class="w-1/2 h-screen">
      <img :src="artichaut" alt="Artichaut" class="w-full h-full object-cover" />
    </div>
  </main>
</template>

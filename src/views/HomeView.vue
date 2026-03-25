<script setup lang="ts">
import Connexion from '@/components/ConnexionForm.vue'
import artichaut from '@/assets/photo/artichaut.jpeg'
</script>

<template>
  <main class="min-h-screen flex">
    <div class="w-full md:w-1/2 flex items-center justify-center bg-brand-fond">
      <Connexion />
    </div>
    <div class="w-full md:w-1/2 h-screen hidden md:flex">
      <img :src="artichaut" alt="Artichaut" class="w-full h-full object-cover" />
    </div>
  </main>
</template>

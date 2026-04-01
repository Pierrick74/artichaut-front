<script lang="ts">
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/components/ui/number-field'

export default {
  components: { NumberField, NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput },
  props: {
    label: { type: String, required: true },
    subtitle: { type: String, default: '' },
    modelValue: { type: Number, default: 0 },
    min: { type: Number, default: 0 },
    max: { type: Number, default: 99 },
  },
  emits: ['update:modelValue'],
}
</script>

<template>
  <div class="flex items-center justify-between w-full">
    <!-- Texte à gauche -->
    <div>
      <p class="font-semibold text-brand-primary">{{ label }}</p>
      <p v-if="subtitle" class="text-sm text-gray-400">{{ subtitle }}</p>
    </div>

    <!-- Compteur à droite -->
    <NumberField :model-value="modelValue" :min="min" :max="max" @update:model-value="$emit('update:modelValue', $event)">
      <div class="flex items-center gap-4">
        <NumberFieldDecrement class="relative static translate-y-0 top-auto left-auto p-2 bg-brand-secondary text-white rounded-lg hover:bg-brand-secondary/80 disabled:opacity-40" />
        <NumberFieldInput class="w-12 h-9 text-center text-xl font-bold border-0 shadow-none bg-transparent focus-visible:ring-0 p-0" />
        <NumberFieldIncrement class="relative static translate-y-0 top-auto right-auto p-2 bg-brand-secondary text-white rounded-lg hover:bg-brand-secondary/80 disabled:opacity-40" />
      </div>
    </NumberField>
  </div>
</template>
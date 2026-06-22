<template>
  <div>
    <label :for="props.label"></label>
    <input 
    :type="props.type" 
    :id="props.id" 
    :placeholder="props.placeholder" 
    v-model="model" 
    class="border px-4 py-2 my-2 rounded-xl "/>
  </div>
</template>

<script setup>
import { defineProps, defineModel } from 'vue'

const model = defineModel()
const props = defineProps({
  label: {
    type: String,
  },
  type: {
    type: String,
    default: 'text',
  },
  id: {
    type: String,
  },
  placeholder: {
    type: String,
  },
})
</script>

<style lang="scss" scoped></style>

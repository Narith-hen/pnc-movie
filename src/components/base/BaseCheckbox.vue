<template>
    <div>
        <label :for="props.id">
            <span>{{ props.label }}</span>
            <input 
            type="checkbox" 
            :name="props.name" 
            :id="props.id" 
            :value="props.value" 
            v-model="model"
            class=""
            >
        </label>
    </div>
</template>

<script setup>
import { defineProps, defineModel } from 'vue';

const model = defineModel();
const props = defineProps({
    label: String,
    id: String,
    name: String,
    type: String,
    value: String,
})
</script>

<style lang="scss" scoped>

</style>
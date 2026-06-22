<template>
    <Button @click.prevent.once.stop="handleClick()">
        <slot name="btn"></slot>
    </Button>
</template>

<script setup>
import { defineProps } from 'vue';

const handleClick = () => {
    alert("Hello world")
}

</script>

<style lang="scss" scoped>

</style>
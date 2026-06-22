<template>
    <div class="bg-white p-8 m-2 border rounded-xl">
        <h1 class="text-xl font-bold">Welcome home page</h1>

        <BaseInput type="text" label="Username" id="username" placeholder="Username" v-model="username"/>
        <h1>My name is : {{ username }}</h1>

        <BaseRadio label="Male" name="gender" id="male" value="Male" v-model="gender"/>
        <BaseRadio label="Female" name="gender" id="Female" value="Female" v-model="gender"/>
        <h1 class="font-bold text-xl"> {{ gender }}</h1>

        <BaseCheckbox label="Football" name="interest" id="football" value="Football" v-model="interests"/>
        <BaseCheckbox label="BikeCycling" name="interest" id="bikecycling" value="Bikecycling" v-model="interests"/>
        <BaseCheckbox label="Sport" name="interest" id="sport" value="Sport" v-model="interests"/>
        <h1>{{ interests }}</h1>

    </div>
</template>

<script setup>

import { ref } from 'vue';

const username = ref("")
const age = ref("")
const gender = ref("")
const interests = ref([])

</script>

<style lang="scss" scoped>

</style>
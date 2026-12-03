<script setup>
import DescriptionSeparator from './DescriptionSeparator.vue';

defineProps({
    description: {
        type: String,
        required: true
    }
});
</script>
<template>
    <DescriptionSeparator />
    <p class="text-sm italic text-justify">{{ description }}</p>
    <DescriptionSeparator />
</template>

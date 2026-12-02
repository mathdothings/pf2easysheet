<script setup>
import DescriptionSeparator from './DescriptionSeparator.vue';

defineProps({
    content: String,
    growth: Number
});
</script>
<template>
    <DescriptionSeparator />
    <p class="text-xs">
        <span class="font-bold italic">Elevada (+{{ growth }}) </span
        >{{ content }}
    </p>
</template>

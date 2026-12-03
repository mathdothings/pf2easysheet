<script setup>
import DescriptionSeparator from './DescriptionSeparator.vue';

defineProps({
    text: String,
    growth: Number
});
</script>
<template>
    <DescriptionSeparator />
    <p class="text-xs">
        <span class="text-justify font-bold italic"
            >Elevada (+{{ growth }}) </span
        >{{ text }}
    </p>
</template>

<script setup>
import DescriptionSeparator from './DescriptionSeparator.vue';

defineProps({
    text: String,
    growth: Number
});
</script>
<template>
    <p class="text-xs">
        <span class="text-justify font-bold italic"
            >Elevada<span v-if="growth">(+{{ growth }})</span></span
        ><span class="ml-1">{{ text }}</span>
    </p>
</template>

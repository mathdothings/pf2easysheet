<script setup>
defineProps({
    content: String,
    growth: Number
});
</script>
<template>
    <p class="text-xs">
        <span class="font-bold italic">Elevada (+{{ growth }}) </span
        >{{ content }}
    </p>
</template>

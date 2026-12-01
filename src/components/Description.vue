<script setup>
defineProps({
    description: {
        type: String,
        required: true
    }
});
</script>
<template>
    <div class="bg-neutral-100 h-0.5 border border-neutral-100"></div>
    <p class="text-sm italic">{{ description }}</p>
    <div class="bg-neutral-100 h-0.5 border border-neutral-100"></div>
</template>

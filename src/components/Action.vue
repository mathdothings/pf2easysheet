<script setup>
import { Icon } from '@iconify/vue';
defineProps({
    value: {
        type: Number,
        required: true
    }
});
</script>

<template>
    <div class="relative inline-flex items-center justify-center">
        <Icon icon="lucide-extended:play-filled" class="size-8" />
        <span class="absolute left-2.5 text-xs font-bold text-white">
            {{ value }}
        </span>
    </div>
</template>

<script setup>
defineProps({
    content: {
        type: String,
        required: true
    }
});
</script>

<template>
    <div
        class="bg-neutral-100 rounded-2xl text-xs flex items-center justify-center w-fit px-3 py-1 line-break-keep-all text-center whitespace-nowrap">
        <span>{{ content }}</span>
    </div>
</template>

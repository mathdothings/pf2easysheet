<script setup>
defineProps({
    content: {
        type: String,
        required: true
    },
    prefix: {
        type: String,
        default: ''
    },
    suffix: {
        type: String,
        default: ''
    }
});
</script>

<template>
    <div
        class="bg-neutral-100 rounded-2xl text-xs flex items-center justify-center w-fit px-3 py-1 line-break-keep-all text-center whitespace-nowrap">
        <span>{{ prefix }}{{ content }}{{ suffix }}</span>
    </div>
</template>

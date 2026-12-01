<script setup>
import { Icon } from '@iconify/vue';
import { computed } from 'vue';

const props = defineProps({
    content: {
        type: String,
        required: true
    },
    color: {
        type: String,
        default: 'bg-neutral-100'
    }
});

const customBackgroundColor = computed(() => {
    switch (props.content.toLowerCase()) {
        case 'druid':
            return 'bg-green-100';
        default:
            return props.color;
    }
});
</script>

<template>
    <div
        class="rounded-2xl text-xs flex items-center justify-center gap-1 w-fit px-3 py-1 line-break-keep-all text-center whitespace-nowrap"
        :class="customBackgroundColor">
        <Icon icon="lucide-extended:paw-print-filled" class="size-4" />
        <span>{{ content }}</span>
    </div>
</template>

<script setup>
import { useClassStyle } from '@/composables/useClassStyle';
import { Icon } from '@iconify/vue';

const props = defineProps({
    source: { type: String, required: true },
    color: { type: String, default: 'bg-neutral-100' }
});

const { style } = useClassStyle(props.source, props.color);
</script>

<template>
    <div
        class="rounded-2xl text-xs flex items-center justify-center w-fit px-3 py-1 text-center whitespace-nowrap"
        :class="[style.backgroundColor, style.color]">
        <Icon :icon="style.icon" class="size-4 mr-1" />
        <span>{{ style.name }}</span>
    </div>
</template>

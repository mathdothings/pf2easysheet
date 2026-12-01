<script setup>
import { ref, onMounted } from 'vue';
import { Icon } from '@iconify/vue';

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

const style = ref({ backGroundColor: '', color: '', icon: '' });

onMounted(() => {
    switch (props.content.toLowerCase()) {
        case 'druid':
            style.value = {
                backGroundColor: 'bg-green-100',
                color: 'text-green-800',
                icon: 'lucide-extended:paw-print-filled'
            };
            break;
        case 'mage':
            style.value = {
                backGroundColor: 'bg-blue-100',
                color: 'text-blue-800',
                icon: 'lucide-extended:book-text-filled'
            };
            break;
        case 'sorcerer':
            style.value = {
                backGroundColor: 'bg-purple-100',
                color: 'text-purple-800',
                icon: 'lucide-extended:wand-sparkles-filled'
            };
            break;
        default:
            return (style.value = {
                backGroundColor: props.color,
                color: 'text-neutral-800',
                icon: 'lucide-extended:tag-filled'
            });
    }
});
</script>

<template>
    <div
        class="rounded-2xl text-xs flex items-center justify-center gap-1 w-fit px-3 py-1 line-break-keep-all text-center whitespace-nowrap"
        :class="style.backGroundColor + ' ' + style.color">
        <Icon :icon="style.icon" class="size-4" />
        <span>{{ content }}</span>
    </div>
</template>

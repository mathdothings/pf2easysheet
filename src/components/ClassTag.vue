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
                icon: 'game-icons:bear-head'
            };
            break;
        case 'mage':
            style.value = {
                backGroundColor: 'bg-blue-100',
                color: 'text-blue-800',
                icon: 'game-icons:pointy-hat'
            };
            break;
        case 'sorcerer':
            style.value = {
                backGroundColor: 'bg-purple-100',
                color: 'text-purple-800',
                icon: 'game-icons:rough-wound'
            };
            break;
        case 'warrior':
            style.value = {
                backGroundColor: 'bg-red-100',
                color: 'text-red-800',
                icon: 'game-icons:relic-blade'
            };
            break;
        case 'rogue':
            style.value = {
                backGroundColor: 'bg-orange-100',
                color: 'text-orange-800',
                icon: 'game-icons:plain-dagger'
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

<script setup>
import { computed } from 'vue';
import { SpellLevel } from '@/enums/SpellLevel';

const props = defineProps({
    level: {
        type: String,
        required: true
    }
});

const levelName = computed(() => {
    if (props.level === SpellLevel.Cantrip) return 'Truque';
    else return 'Magia ' + props.level;
});
</script>

<template>
    <div
        class="bg-black text-white font-bold rounded-2xl text-xs flex items-center justify-center w-fit px-3 py-1 line-break-keep-all text-center whitespace-nowrap">
        <span>{{ levelName }}</span>
    </div>
</template>

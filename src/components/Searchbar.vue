<script setup>
import { ref } from 'vue';
import { Icon } from '@iconify/vue';

const input = ref('');
</script>

<template>
    <div class="flex items-center gap-2">
        <input
            v-model="input"
            type="text"
            placeholder="Search..."
            class="bg-neutral-800 rounded-2xl p-2 focus:text-white" />
        <Icon icon="lucide:search" class="size-5" />
    </div>
</template>

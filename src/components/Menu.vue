<script setup>
import { Icon } from '@iconify/vue';
import Searchbar from './Searchbar.vue';

defineProps({
    query: {
        type: String,
        default: ''
    },
    level: {
        type: String,
        default: ''
    },
    levels: {
        type: Array,
        default: () => []
    },
    sortAscending: {
        type: Boolean,
        default: true
    }
});

defineEmits(['update:query', 'update:level', 'toggle-sort']);
</script>

<template>
    <nav class="bg-black text-white rounded-b-2xl px-2 py-4 w-full">
        <div class="mx-2 flex flex-col gap-3">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <Icon
                        icon="lucide-extended:circle-user-filled"
                        class="size-7" />
                    <p class="text-sm">Wigglif</p>
                </div>
                <p>Druid</p>
            </div>
            <Searchbar
                :query="query"
                :level="level"
                :levels="levels"
                :sort-ascending="sortAscending"
                @update:query="$emit('update:query', $event)"
                @update:level="$emit('update:level', $event)"
                @toggle-sort="$emit('toggle-sort')" />
        </div>
    </nav>
</template>

<script setup>
import { Icon } from '@iconify/vue';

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
    <div class="flex flex-col gap-2">
        <label class="sr-only" for="spell-search">Filter spells by name</label>
        <div class="flex items-center gap-2 rounded-xl bg-neutral-800 px-3">
            <input
                id="spell-search"
                type="search"
                :value="query"
                placeholder="Search spells..."
                class="min-w-0 flex-1 bg-transparent py-2 text-sm placeholder:text-neutral-400"
                @input="$emit('update:query', $event.target.value)" />
            <Icon icon="lucide:search" class="size-5 shrink-0" />
        </div>
        <div class="flex gap-2">
            <label class="sr-only" for="spell-level">Filter by spell level</label>
            <select
                id="spell-level"
                :value="level"
                class="min-w-0 flex-1 rounded-xl bg-neutral-800 px-3 py-2 text-sm"
                @change="$emit('update:level', $event.target.value)">
                <option value="">All levels</option>
                <option v-for="spellLevel in levels" :key="spellLevel" :value="spellLevel">
                    {{ spellLevel === 'Cantrip' ? spellLevel : `Level ${spellLevel}` }}
                </option>
            </select>
            <button
                type="button"
                class="shrink-0 rounded-xl bg-neutral-800 px-3 py-2 text-sm"
                :aria-label="sortAscending ? 'Sort spells Z to A' : 'Sort spells A to Z'"
                @click="$emit('toggle-sort')">
                Name {{ sortAscending ? 'A–Z' : 'Z–A' }}
            </button>
        </div>
    </div>
</template>

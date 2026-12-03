<script setup>
import { Icon } from '@iconify/vue';
import Searchbar from './Searchbar.vue';

defineProps({
    character: Object,
    filterType: {
        type: String,
        default: 'name'
    },
    filterValue: {
        type: String,
        default: ''
    },
    levels: {
        type: Array,
        default: () => []
    },
    tags: {
        type: Array,
        default: () => []
    },
    sortAscending: {
        type: Boolean,
        default: true
    },
    section: {
        type: String,
        default: 'spells'
    }
});

defineEmits([
    'apply-filter',
    'update:section',
    'update:sort-ascending'
]);
</script>

<template>
    <nav class="bg-black text-white px-2 py-4 w-full">
        <div class="mx-2 flex flex-col gap-3">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <Icon
                        icon="lucide-extended:circle-user-filled"
                        class="size-7" />
                    <p class="text-sm font-bold">{{ character.name }}</p>
                </div>
                <p class="text-xs bg-white px-4 py-1 text-black rounded-2xl">
                    {{ character.class }}
                </p>
            </div>
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <button
                        type="button"
                        class="rounded-2xl p-3 text-xs"
                        :class="
                            section === 'spells'
                                ? 'bg-neutral-700'
                                : 'bg-neutral-900'
                        "
                        :aria-pressed="section === 'spells'"
                        @click="$emit('update:section', 'spells')">
                        <Icon icon="game-icons:fairy-wand" class="size-5" />
                    </button>
                    <button
                        type="button"
                        class="rounded-2xl p-3 text-xs"
                        :class="
                            section === 'traits'
                                ? 'bg-neutral-700'
                                : 'bg-neutral-900'
                        "
                        :aria-pressed="section === 'traits'"
                        @click="$emit('update:section', 'traits')">
                        <Icon icon="game-icons:biceps" class="size-5" />
                    </button>
                    <button
                        type="button"
                        class="rounded-2xl p-3 text-xs"
                        :class="
                            section === 'animal-companions'
                                ? 'bg-neutral-700'
                                : 'bg-neutral-900'
                        "
                        :aria-pressed="section === 'animal-companions'"
                        @click="$emit('update:section', 'animal-companions')">
                        <Icon icon="game-icons:cat" class="size-5" />
                    </button>
                </div>
                <Searchbar
                    :filter-type="filterType"
                    :filter-value="filterValue"
                    :levels="levels"
                    :tags="tags"
                    :sort-ascending="sortAscending"
                    @apply-filter="$emit('apply-filter', $event)"
                    @update:sort-ascending="
                        $emit('update:sort-ascending', $event)
                    " />
            </div>
        </div>
    </nav>
</template>

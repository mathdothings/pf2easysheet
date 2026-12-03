<script setup>
import { computed, ref } from 'vue';
import { Icon } from '@iconify/vue';

const props = defineProps({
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
    }
});

const emit = defineEmits(['apply-filter', 'toggle-sort']);
const filterDialog = ref(null);
const draftType = ref('name');
const draftValue = ref('');
const hasAnAppliedFilter = ref(false);

function openFilterDialog() {
    draftType.value = props.filterType;
    draftValue.value = props.filterValue;
    filterDialog.value.showModal();
}

function applyFilter() {
    emit('apply-filter', {
        type: draftType.value,
        value: draftValue.value
    });
    hasAnAppliedFilter.value = true;
    filterDialog.value.close();
}

function clearFilter() {
    emit('apply-filter', {
        type: draftType.value,
        value: ''
    });
    hasAnAppliedFilter.value = false;
    filterDialog.value.close();
}

const hasNonEmptyActiveFilter = computed(() => {
    return hasAnAppliedFilter.value && draftValue.value.length > 0;
});
</script>

<template>
    <div class="flex items-center justify-end gap-2">
        <button
            type="button"
            class="rounded-2xl bg-neutral-800 p-2"
            aria-label="Open filters"
            aria-haspopup="dialog"
            @click="openFilterDialog">
            <Icon
                icon="lucide:sliders-horizontal"
                class="size-5"
                :class="{ 'text-sky-400': hasNonEmptyActiveFilter }" />
        </button>
        <button
            type="button"
            class="rounded-2xl bg-neutral-800 px-3 py-2 text-sm"
            :aria-label="
                sortAscending ? 'Sort spells Z to A' : 'Sort spells A to Z'
            "
            @click="emit('toggle-sort')">
            <Icon
                icon="lucide:sort-asc"
                class="size-5"
                :class="{ 'rotate-180': !sortAscending }" />
        </button>

        <dialog
            ref="filterDialog"
            @click.self="filterDialog.close()"
            class="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-neutral-900 p-5 text-white shadow-xl backdrop:bg-black/60">
            <div class="flex flex-col gap-4">
                <div class="flex items-center gap-2">
                    <Icon icon="lucide:sliders-horizontal" class="size-7" />
                    <h2 class="text-lg font-semibold">Filtros</h2>
                </div>
                <label class="flex flex-col gap-1 text-sm">
                    Filtrar por
                    <select
                        v-model="draftType"
                        class="rounded-2xl bg-neutral-800 px-3 py-2"
                        @change="draftValue = ''">
                        <option value="name">Nome</option>
                        <option value="level">Nível</option>
                        <option value="tag">Traço</option>
                    </select>
                </label>

                <label
                    v-if="draftType === 'name'"
                    class="flex flex-col gap-1 text-sm">
                    Nome
                    <input
                        v-model="draftValue"
                        type="search"
                        placeholder="Bola de Fogo"
                        class="rounded-2xl bg-neutral-800 px-3 py-2 placeholder:text-neutral-400 placeholder:italic" />
                </label>
                <label
                    v-else-if="draftType === 'level'"
                    class="flex flex-col gap-1 text-sm">
                    Nível
                    <select
                        v-model="draftValue"
                        class="rounded-2xl bg-neutral-800 px-3 py-2">
                        <option value="">Selecione o nível</option>
                        <option
                            v-for="level in levels"
                            :key="level"
                            :value="level">
                            {{ level === '1' ? level : `Nível ${level}` }}
                        </option>
                    </select>
                </label>
                <label v-else class="flex flex-col gap-1 text-sm">
                    Traço
                    <select
                        v-model="draftValue"
                        class="rounded-2xl bg-neutral-800 px-3 py-2">
                        <option value="">Selecione o traço</option>
                        <option v-for="tag in tags" :key="tag" :value="tag">
                            {{ tag }}
                        </option>
                    </select>
                </label>

                <div class="flex justify-between gap-2">
                    <button
                        type="button"
                        class="rounded-2xl bg-neutral-800 px-3 py-2 text-sm"
                        @click="clearFilter">
                        Limpar
                    </button>
                    <button
                        @click.self="applyFilter"
                        class="rounded-2xl bg-white px-3 py-2 text-sm text-neutral-900">
                        Aplicar
                    </button>
                </div>
            </div>
        </dialog>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { Icon } from '@iconify/vue';
import { SpellLevel } from '@/enums/SpellLevel';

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

const emit = defineEmits(['apply-filter', 'update:sort-ascending']);
const filterDialog = ref(null);

const draftType = ref('name');
const draftValue = ref('');
const draftSortAscending = ref(true);

const initialDraftType = ref(null);
const initialDraftValue = ref(null);
const initialDraftSortAscending = ref(null);

function open() {
    draftType.value = props.filterType;
    draftValue.value = props.filterValue;
    draftSortAscending.value = props.sortAscending;

    initialDraftType.value = props.filterType;
    initialDraftValue.value = props.filterValue;
    initialDraftSortAscending.value = props.sortAscending;

    filterDialog.value.showModal();
}

function apply() {
    emit('apply-filter', {
        type: draftType.value,
        value: draftValue.value
    });
    emit('update:sort-ascending', draftSortAscending.value);
    filterDialog.value.close();
}

function reset() {
    emit('apply-filter', {
        type: 'name',
        value: ''
    });
    emit('update:sort-ascending', true);

    draftType.value = 'name';
    draftValue.value = '';
    draftSortAscending.value = true;
}

const hasNonEmptyActiveFilter = computed(() => {
    return props.filterValue.trim().length > 0;
});

const canApply = computed(() => {
    const diffType = draftType.value !== initialDraftType.value;
    const diffVal = draftValue.value !== initialDraftValue.value;
    const diffSort =
        draftSortAscending.value !== initialDraftSortAscending.value;

    return diffType || diffVal || diffSort;
});
</script>

<template>
    <div class="flex items-center justify-end gap-2">
        <button
            type="button"
            class="rounded-2xl bg-neutral-800 p-2 transition-colors hover:bg-neutral-700"
            aria-label="Open filters"
            aria-haspopup="dialog"
            @click="open">
            <Icon
                icon="lucide:sliders-horizontal"
                class="size-5"
                :class="{ 'text-sky-400': hasNonEmptyActiveFilter }" />
        </button>

        <dialog
            ref="filterDialog"
            @click.self="filterDialog.close()"
            class="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-neutral-900 p-5 text-white shadow-xl backdrop:bg-black/60">
            <div class="flex flex-col gap-5">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <Icon icon="lucide:sliders-horizontal" class="size-6" />
                        <h2 class="text-lg font-semibold">
                            Organizar e Filtrar
                        </h2>
                    </div>
                    <button
                        type="button"
                        class="rounded-full p-2 text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
                        aria-label="Fechar"
                        @click="filterDialog.close()">
                        <Icon icon="lucide:x" class="size-5" />
                    </button>
                </div>

                <section class="flex flex-col gap-2">
                    <h3 class="text-sm font-medium text-neutral-300">
                        Ordenação
                    </h3>
                    <div
                        class="grid grid-cols-2 gap-2 rounded-2xl bg-neutral-800 p-1">
                        <button
                            type="button"
                            class="flex items-center justify-center gap-2 rounded-2xl px-3 py-2 text-sm transition-colors"
                            :class="
                                draftSortAscending
                                    ? 'bg-white text-neutral-900'
                                    : 'text-neutral-300 hover:bg-neutral-700'
                            "
                            :aria-pressed="draftSortAscending"
                            @click="draftSortAscending = true">
                            <Icon icon="lucide:sort-asc" class="size-4" />
                            Ascendente
                        </button>
                        <button
                            type="button"
                            class="flex items-center justify-center gap-2 rounded-2xl px-3 py-2 text-sm transition-colors"
                            :class="
                                !draftSortAscending
                                    ? 'bg-white text-neutral-900'
                                    : 'text-neutral-300 hover:bg-neutral-700'
                            "
                            :aria-pressed="!draftSortAscending"
                            @click="draftSortAscending = false">
                            <Icon
                                icon="lucide:sort-asc"
                                class="size-4 rotate-180" />
                            Descendente
                        </button>
                    </div>
                </section>

                <section class="flex flex-col gap-2">
                    <h3 class="text-sm font-medium text-neutral-300">
                        Filtrar por
                    </h3>
                    <div class="grid grid-cols-3 gap-2">
                        <button
                            v-for="option in [
                                { type: 'name', label: 'Nome' },
                                { type: 'level', label: 'Nível' },
                                { type: 'tag', label: 'Traços' }
                            ]"
                            :key="option.type"
                            type="button"
                            class="rounded-2xl px-3 py-2 text-sm transition-colors"
                            :class="
                                draftType === option.type
                                    ? 'bg-white font-medium text-neutral-950'
                                    : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                            "
                            :aria-pressed="draftType === option.type"
                            @click="
                                draftType = option.type;
                                draftValue = '';
                            ">
                            {{ option.label }}
                        </button>
                    </div>
                </section>

                <label
                    v-if="draftType === 'name'"
                    class="flex flex-col gap-2 text-sm">
                    Nome
                    <input
                        v-model="draftValue"
                        type="search"
                        placeholder="Bola de Fogo"
                        class="rounded-2xl border border-neutral-700 bg-neutral-800 px-3 py-2.5 placeholder:text-neutral-500 placeholder:italic" />
                </label>
                <label
                    v-else-if="draftType === 'level'"
                    class="flex flex-col gap-2 text-sm">
                    Nível
                    <select
                        v-model="draftValue"
                        class="rounded-2xl border border-neutral-700 bg-neutral-800 px-3 py-2.5">
                        <option value="">Selecione o nível</option>
                        <option
                            v-for="level in levels"
                            :key="level"
                            :value="level">
                            {{
                                level === SpellLevel.Cantrip
                                    ? 'Truque'
                                    : `${level}º Nível`
                            }}
                        </option>
                    </select>
                </label>
                <label v-else class="flex flex-col gap-2 text-sm">
                    Traço
                    <select
                        v-model="draftValue"
                        class="rounded-2xl border border-neutral-700 bg-neutral-800 px-3 py-2.5">
                        <option value="">Selecione o traço</option>
                        <option v-for="tag in tags" :key="tag" :value="tag">
                            {{ tag }}
                        </option>
                    </select>
                </label>

                <div
                    class="flex justify-between gap-2 border-t border-neutral-800 pt-4">
                    <button
                        type="button"
                        class="rounded-2xl bg-neutral-800 px-4 py-2.5 text-sm transition-colors hover:bg-neutral-700"
                        @click="reset">
                        Resetar
                    </button>
                    <button
                        type="button"
                        class="rounded-2xl bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:bg-neutral-700 disabled:text-neutral-500 disabled:hover:bg-neutral-700"
                        :disabled="!canApply"
                        @click="apply">
                        Aplicar
                    </button>
                </div>
            </div>
        </dialog>
    </div>
</template>

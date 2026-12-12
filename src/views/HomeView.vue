<script setup>
import { computed, ref } from 'vue';
import Menu from '@/components/Menu.vue';
import Spell from '@/components/Spell.vue';
import { SpellLevel } from '@/enums/SpellLevel';
import { Classes } from '@/enums/Classes';
import { Spells } from '@/dataset/Spells';

const character = {
    name: 'Wigglif Pata Seca',
    class: Classes.Druid,
    image: '/src/assets/wigglif-image.jpeg',
    canPrepareSpells: true
};

const traits = [];
const animalCompanions = [];

const activeFilter = ref({ type: 'name', value: '' });
const sortAscending = ref(true);
const selectedSection = ref('spells');

function compareSpellLevels(a, b) {
    const levelA = a === SpellLevel.Cantrip ? 0 : Number(a);
    const levelB = b === SpellLevel.Cantrip ? 0 : Number(b);
    return levelA - levelB;
}

const levels = computed(() =>
    [...new Set(Spells.map((spell) => spell.level))].sort(compareSpellLevels)
);

const tags = computed(() =>
    [...new Set(Spells.flatMap((spell) => spell.tags))].sort((a, b) =>
        a.localeCompare(b)
    )
);

const filteredSpells = computed(() => {
    const filterValue = activeFilter.value.value.trim().toLocaleLowerCase();

    return Spells.filter((spell) => {
        if (!filterValue) return true;

        if (activeFilter.value.type === 'name') {
            return spell.name.toLocaleLowerCase().includes(filterValue);
        }
        if (activeFilter.value.type === 'level') {
            return spell.level.toLocaleLowerCase() === filterValue;
        }
        return spell.tags.some(
            (tag) => tag.toLocaleLowerCase() === filterValue
        );
    }).sort((a, b) => {
        const sortDirection = sortAscending.value ? 1 : -1;

        if (!filterValue) {
            const levelOrder =
                compareSpellLevels(a.level, b.level) * sortDirection;
            if (levelOrder !== 0) return levelOrder;
        }

        return a.name.localeCompare(b.name) * sortDirection;
    });
});

function applyFilter(filter) {
    activeFilter.value = filter;
}
</script>

<template>
    <div class="flex flex-col min-h-dvh text-neutral-800">
        <header class="sticky top-0 z-10">
            <Menu
                :character="character"
                :filter-type="activeFilter.type"
                :filter-value="activeFilter.value"
                :levels="levels"
                :tags="tags"
                :sort-ascending="sortAscending"
                :section="selectedSection"
                @apply-filter="applyFilter"
                @update:section="selectedSection = $event"
                @update:sort-ascending="sortAscending = $event" />
        </header>
        <main class="flex flex-col flex-1 gap-2 my-2">
            <template v-if="selectedSection === 'spells'">
                <div class="flex items-center gap-1 mx-3">
                    <p
                        class="text-white text-xs bg-black px-3 py-1 rounded-2xl w-fit">
                        Magias
                    </p>
                    <p
                        class="text-white text-xs bg-black px-3 py-1 rounded-2xl w-fit">
                        {{ filteredSpells.length }}
                    </p>
                </div>
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-2 mx-2">
                    <Spell
                        v-for="spell in filteredSpells"
                        :key="spell.name"
                        :name="spell.name"
                        :actions="spell.actions"
                        :cantrip="spell.cantrip"
                        :level="spell.level"
                        :traditions="spell.traditions"
                        :source="spell.source"
                        :description="spell.description"
                        :tags="spell.tags"
                        :trigger="spell.trigger"
                        :execution="spell.execution"
                        :range="spell.range"
                        :target="spell.target"
                        :area="spell.area"
                        :duration="spell.duration"
                        :heighteneds="spell.heighteneds"
                        :defense="spell.defense"
                        :fail="spell.fail"
                        :critical-fail="spell.criticalFail"
                        :success="spell.success"
                        :critical-success="spell.criticalSuccess"
                        :reference="spell.reference" />
                    <p
                        v-if="filteredSpells.length === 0"
                        class="mx-2 text-sm text-neutral-500 italic">
                        Nenhuma magia encontrada.
                    </p>
                </div>
            </template>

            <template
                v-if="selectedSection === 'traits'"
                class="mx-4 text-sm text-neutral-500">
                <p
                    class="ml-2 text-white text-xs bg-black px-3 py-1 rounded-2xl w-fit">
                    Talentos
                </p>
                <p class="mx-2 text-sm text-neutral-500 italic">
                    Talentos estarão disponíveis em breve.
                </p>
            </template>
            <template
                v-if="selectedSection === 'animal-companions'"
                class="mx-4 text-sm text-neutral-500">
                <p
                    class="ml-2 text-white text-xs bg-black px-3 py-1 rounded-2xl w-fit">
                    Companheiros Animais & Familiares
                </p>
                <p class="mx-2 text-sm text-neutral-500 italic">
                    Companheiros Animais e Familiares estarão disponíveis em
                    breve.
                </p>
            </template>
        </main>
        <!-- <Footer /> -->
    </div>
</template>

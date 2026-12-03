<script setup>
import { computed, ref } from 'vue';
import Menu from '@/components/Menu.vue';
import Spell from '@/components/Spell.vue';
import { Actions } from '@/enums/Actions';
import { SpellLevel } from '@/enums/SpellLevel';
import { Classes } from '@/enums/Classes';

const character = {
    name: 'Wigglif',
    class: Classes.Druid,
    canPrepareSpells: true
};
const spells = [
    {
        name: 'Arco Elétrico',
        action: Actions.TwoActions,
        level: SpellLevel.Cantrip,
        traditions: ['Arcana', 'Primal'],
        tags: ['Truque', 'Concentração', 'Eletricidade', 'Manuseio'],
        source: Classes.Druid,
        defense: 'Reflexos básico',
        range: '9 metros',
        target: '1 ou 2 criaturas',
        description:
            'Um arco de relâmpago salta de um alvo para outro. Cada alvo sofre 2d4 de dano de eletricidade, com direito a um salvamento básico de Reflexos.',
        heightenedGrowth: 1,
        heightenedContent: 'O dano aumenta em 1d4.',
        reference: 'Livro do Jogador p. 315'
    },
    {
        name: 'Aperto Ácido',
        action: Actions.TwoActions,
        level: SpellLevel.SpellLevelTwo,
        traditions: ['Arcana', 'Primal'],
        tags: ['Ácido', 'Concentração', 'Manuseio'],
        source: Classes.Druid,
        defense: 'Reflexos',
        range: '36 metros',
        target: '1 criatura',
        description:
            'Uma mão efêmera e com garras aperta o alvo, queimando-o com ácido mágico. O alvo sofre 2d8 de dano de ácido mais 1d6 de dano persistente de ácido, dependendo do salvamento de Reflexos. Quem estiver sofrendo do dano persistente de ácido desta magia sofre uma penalidade de -3 metros de Velocidade.',
        heightenedGrowth: 2,
        heightenedContent:
            'O dano inicial aumenta em 2d8 e o dano persistente de ácido aumenta em 1d6.',
        criticalSuccess: 'A criatura não é afetada.',
        success:
            'A criatura sofre metade do dano, nenhum dano persistente, e a garra a move até 1,5 metro em uma direção da sua escolha.',
        fail: 'A criatura sofre o dano inteiro e o dano persistente, e a garra move-se até 3 metros em uma direção da sua escolha.',
        criticalFail:
            'A criatura sofre o dobro do dano e o dano persistente total, e a garra a move até 6 metros em uma direção da sua escolha.',
        reference: 'Livro do Jogador p. 315'
    },
    {
        name: 'Bola de Fogo',
        action: Actions.TwoActions,
        level: SpellLevel.SpellLevelThree,
        traditions: ['Arcana', 'Primal'],
        tags: ['Concentração', 'Fogo', 'Manuseio'],
        source: Classes.Druid,
        defense: 'Reflexos básico',
        range: '150 metros',
        area: 'explosão de 6 metros',
        description:
            'Uma feroz explosão de fogo detona em um local designado por você, causando 6d6 de dano de fogo.',
        heightenedGrowth: 1,
        heightenedContent: 'O dano aumenta em 2d6.',
        reference: 'Livro do Jogador p. 319'
    }
];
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
    [...new Set(spells.map((spell) => spell.level))].sort(compareSpellLevels)
);

const tags = computed(() =>
    [...new Set(spells.flatMap((spell) => spell.tags))].sort((a, b) =>
        a.localeCompare(b)
    )
);

const filteredSpells = computed(() => {
    const filterValue = activeFilter.value.value.trim().toLocaleLowerCase();

    return spells
        .filter((spell) => {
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
        })
        .sort((a, b) => {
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
                        :action="spell.action"
                        :cantrip="spell.cantrip"
                        :level="spell.level"
                        :traditions="spell.traditions"
                        :source="spell.source"
                        :description="spell.description"
                        :tags="spell.tags"
                        :range="spell.range"
                        :target="spell.target"
                        :area="spell.area"
                        :heightenedContent="spell.heightenedContent"
                        :heightenedGrowth="spell.heightenedGrowth"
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
        <!-- <footer>Rodapé</footer> -->
    </div>
</template>

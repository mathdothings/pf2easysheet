<script setup>
import { computed, ref } from 'vue';
import Menu from '@/components/Menu.vue';
import Spell from '@/components/Spell.vue';
import { Actions } from '@/enums/Actions';
import { SpellLevel } from '@/enums/SpellLevel';
import { Classes } from '@/enums/Classes';

const character = {
    name: 'Wigglif Pata Seca',
    class: Classes.Druid,
    image: '/src/assets/wigglif-image.jpeg',
    canPrepareSpells: true
};
const spells = [
    {
        name: 'Arco Elétrico',
        actions: [Actions.TwoActions],
        level: SpellLevel.Cantrip,
        traditions: ['Arcana', 'Primal'],
        tags: ['Truque', 'Concentração', 'Eletricidade', 'Manuseio'],
        source: Classes.Druid,
        defense: 'Reflexos básico',
        range: '9 metros',
        target: '1 ou 2 criaturas',
        description: {
            base: 'Um arco de relâmpago salta de um alvo para outro. Cada alvo sofre 2d4 de dano de eletricidade, com direito a um salvamento básico de Reflexos.'
        },
        heighteneds: [{ text: 'O dano aumenta em 1d4.', growth: 1 }],
        reference: 'Livro do Jogador p. 315'
    },
    {
        name: 'Garra Retalhadora',
        actions: [Actions.TwoActions],
        level: SpellLevel.Cantrip,
        traditions: ['Arcana', 'Primal'],
        tags: ['Ataque', 'Concentração', 'Manuseio', 'Truque Mágico'],
        source: Classes.Druid,
        defense: 'CA',
        range: 'toque',
        target: '1 criatura',
        description: {
            base: 'Você transforma temporariamente seu membro em um apêndice com garras. Faça um teste de ataque com magia corpo a corpo contra a CA do alvo. Se acertar, você causa 2d6 de dano cortante ou 2d6 de dano perfurante, além de 2 de dano persistente de sangramento. Com um sucesso crítico, você causa o dobro do dano, incluindo o de sangramento.'
        },
        heighteneds: [
            {
                text: 'O dano aumenta em 1d6 e o dano persistente de sangramento em 1.',
                growth: 1
            }
        ],
        reference: 'Livro do Jogador p. 342'
    },
    {
        name: 'Estabilizar',
        actions: [Actions.TwoActions],
        level: SpellLevel.Cantrip,
        traditions: ['Divina', 'Primal'],
        tags: ['Concentração', 'Cura', 'Manuseio', 'Truque', 'Vitalidade'],
        source: Classes.Druid,
        range: '9 metros',
        target: '1 criatura morrendo',
        description: {
            base: 'Energia vital fecha as portas da morte. O alvo perde a condição morrendo (mas permanece inconsciente e com 0 PV).'
        },
        reference: 'Livro do Jogador p. 334'
    },
    {
        name: 'Luz',
        actions: [Actions.TwoActions],
        level: SpellLevel.Cantrip,
        traditions: ['Arcana', 'Divina', 'Ocultista', 'Primal'],
        tags: ['Truque', 'Concentração', 'Luz', 'Manuseio'],
        source: Classes.Druid,
        range: '36 metros',
        duration: 'até as suas próximas preparações diárias',
        description: {
            base: 'Você cria um orbe de luz que emite luz forte em um raio de 6 metros (e luz fraca pelos próximos 6 metros), na cor que você quiser. Se criar a luz no mesmo espaço de uma criatura voluntária, você pode anexar a luz a ela, fazendo com que o orbe flutue perto dessa cria- tura enquanto esta se mover. Você pode Sustentar esta Magia para mover a luz até 18 metros; você pode anexá-la ou desanexá-la de uma criatura como parte desse movimento. Você pode Dispensar esta magia. Se você Conjurar esta Magia enquanto já tiver quatro magias luz ativas, precisará escolher uma das já existentes para encerrar.'
        },
        heighteneds: [
            {
                text: 'O orbe emite luz forte em um raio de 18 metros (e luz fraca pelos próximos 18 metros).',
                growth: 4
            }
        ],
        reference: 'Livro do Jogador p. 346'
    },
    {
        name: 'Detectar Magia',
        actions: [Actions.TwoActions],
        level: SpellLevel.Cantrip,
        traditions: ['Arcana', 'Divina', 'Ocultista', 'Primal'],
        tags: ['Concentração', 'Detecção', 'Manuseio', 'Truque'],
        source: Classes.Druid,
        area: 'emanação de 9 metros',
        description: {
            base: 'Você emite um pulso que registra a presença de magia. Isso só indi- ca a presença ou ausência de magia. É possível optar por ignorar a magia da qual se tem plena consciência, como as de itens mágicos e magias contínuas suas e dos seus aliados. Você detecta magias de ilusão apenas se o efeito dela for de um ranque menor do que o de detectar magia. No entanto, itens que têm uma aura de ilusão, mas não têm aparência enganosa (como uma poção de invisibilidade) costumam ser detectados normalmente.'
        },
        heighteneds: [
            {
                text: 'Você descobre o ranque ou nível do efeito mágico mais poderoso que a magia detectar, ao critério do Mestre.',
                growth: 3
            },
            {
                text: 'Como no 3º ranque, mas você também identifica a fonte da magia de ranque mais alto. Como ocorre com um sentido impreciso, você não descobre a localização exata, mas pode restringir a fonte a um cubo com 1,5 metro de lado (ou o mais próximo, se for maior que isso).',
                growth: 4
            }
        ],
        reference: 'Livro do Jogador p. 330'
    },
    {
        name: 'Curar',
        actions: [Actions.OneAction, Actions.TwoActions, Actions.ThreeActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Divina', 'Primal'],
        tags: ['Cura', 'Manuseio', 'Vitalidade'],
        source: Classes.Druid,
        description: {
            base: 'Você canaliza a energia vital para curar os vivos ou ferir os mortos-vivos. Se o alvo for uma criatura viva voluntária, você recupera 1d8 PVs dela. Se o alvo for um morto-vivo, você causa 1d8 de dano vital, com direito a um teste básico de Fortitude. A quantidade de ações que você gastar ao Conjurar esta Magia determina alvos, distância, área e outros parâmetros.',
            actions: [
                {
                    action: Actions.OneAction,
                    description: 'Esta magia tem distância de toque.'
                },
                {
                    action: Actions.TwoActions,
                    traits: ['concentração'],
                    description:
                        'Esta magia tem 9 metros de distância. Se você estiver curando uma criatura viva, aumente os PVs restaurados em 8.'
                },
                {
                    action: Actions.ThreeActions,
                    traits: ['concentração'],
                    description:
                        'Você dispersa energia vital em uma emanação de 9 metros. Isso tem como alvo todas as criaturas vivas e mortas-vivas que estiverem na área.'
                }
            ]
        },
        range: 'varia',
        target: '1 criatura viva voluntária ou 1 criatura morta-viva',
        heighteneds: [
            {
                text: 'A quantidade de cura ou dano aumenta em 1d8, e a cura extra para a versão de 2 ações aumenta em 8.',
                growth: 1
            }
        ],
        reference: 'Livro do Jogador p. 330'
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
                        :actions="spell.actions"
                        :cantrip="spell.cantrip"
                        :level="spell.level"
                        :traditions="spell.traditions"
                        :source="spell.source"
                        :description="spell.description"
                        :tags="spell.tags"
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

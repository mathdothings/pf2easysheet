<script setup>
import Menu from '@/components/Menu.vue';
import Spell from '@/components/Spell.vue';

const spells = [
    {
        name: 'Electric Arc',
        action: '2',
        level: 'Cantrip',
        traditions: ['Arcane', 'Primal'],
        tags: ['Cantrip', 'Concentrate', 'Electricity', 'Manipulate'],
        source: 'Druid',
        defense: 'basic Reflex',
        range: '30 feet',
        target: '1 or 2 creatures',
        description:
            'An arc of lightning leaps from one target to another. Each target takes 2d4 electricity damage with a basic Reflex save.',
        heightenedGrowth: 1,
        heightenedContent: 'The damage increases by 1d4.',
        reference: 'Player Core pg. 328'
    },
    {
        name: 'Fireball',
        action: '2',
        level: '3',
        traditions: ['Arcane', 'Primal'],
        tags: ['Concentrate', 'Fire', 'Manipulate'],
        source: 'Druid',
        defense: 'basic Reflex',
        range: '500 feet',
        area: '20-foot burst',
        description:
            'A roaring blast of fire detonates at a spot you designate, dealing 6d6 fire damage.',
        heightenedGrowth: 1,
        heightenedContent: 'The damage increases by 2d6.',
        reference: 'Player Core pg. 331'
    }
];
</script>

<template>
    <div class="flex flex-col min-h-dvh text-neutral-800">
        <header class="sticky top-0 z-10">
            <Menu />
        </header>
        <main class="flex flex-col flex-1 gap-2 my-2">
            <Spell
                v-for="spell in spells"
                :key="spell.name"
                :name="spell.name"
                :action="spell.action"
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
                :reference="spell.reference" />
        </main>
        <!-- <footer>Rodapé</footer> -->
    </div>
</template>

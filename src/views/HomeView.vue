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
        name: 'Gouging Claw',
        action: '2',
        level: 'Cantrip',
        traditions: ['Arcane', 'Primal'],
        tags: ['Attack', 'Cantrip', 'Concentrate', 'Manipulate', 'Morph'],
        source: 'Druid',
        defense: 'AC',
        range: 'touch',
        target: '1 creature',
        description:
            "You temporarily morph your limb into a clawed appendage. Make a melee spell attack roll against your target's AC. If you hit, you deal your choice of 2d6 slashing damage or 2d6 piercing damage, plus 2 persistent bleed damage. On a critical success, you deal double damage and double bleed damage.",
        heightenedGrowth: 1,
        heightenedContent:
            'The damage increases by 1d6 and the persistent bleed damage increases by 1.',
        reference: 'Player Core pg. 333'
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

<script setup>
import Menu from '@/components/Menu.vue';
import Spell from '@/components/Spell.vue';
</script>

<template>
    <div class="flex flex-col min-h-dvh text-neutral-800">
        <header class="sticky top-0 z-10">
            <Menu />
        </header>
        <main class="flex flex-col flex-1 gap-2 my-2">
            <Spell
                name="Fireball"
                :traditions="['Arcane', 'Primal']"
                source="Druid"
                defense="basic Reflex"
                range="500 feet"
                area="20-foot burst"
                heightened-content="The damage increases by 2d6."
                :heightened-growth="1"
                description="A roaring blast of fire detonates at a spot you designate, dealing 6d6 fire damage."
                level="3"
                :tags="['Concentrate', 'Fire', 'Manipulate']"
                reference="Player Core p. 331" />
            <Spell
                name="Fireball"
                :action="2"
                :traditions="['Arcane', 'Primal']"
                source="Mage"
                defense="basic Reflex"
                range="500 feet"
                area="20-foot burst"
                heightened-content="The damage increases by 2d6."
                :heightened-growth="1"
                description="A roaring blast of fire detonates at a spot you designate, dealing 6d6 fire damage."
                level="3"
                :tags="['Concentrate', 'Fire', 'Manipulate']"
                reference="Player Core p. 331" />
            <Spell
                name="Fireball"
                :action="2"
                :traditions="['Arcane', 'Primal']"
                source="Sorcerer"
                defense="basic Reflex"
                range="500 feet"
                area="20-foot burst"
                heightened-content="The damage increases by 2d6."
                :heightened-growth="1"
                description="A roaring blast of fire detonates at a spot you designate, dealing 6d6 fire damage."
                level="3"
                :tags="['Concentrate', 'Fire', 'Manipulate']"
                reference="Player Core p. 331" />
            <Spell
                name="Fireball"
                :action="2"
                :traditions="['Arcane', 'Primal']"
                source="Warrior"
                defense="basic Reflex"
                range="500 feet"
                area="20-foot burst"
                heightened-content="The damage increases by 2d6."
                :heightened-growth="1"
                description="A roaring blast of fire detonates at a spot you designate, dealing 6d6 fire damage."
                level="3"
                :tags="['Concentrate', 'Fire', 'Manipulate']"
                reference="Player Core p. 331" />
            <Spell
                name="Fireball"
                :action="2"
                :traditions="['Arcane', 'Primal']"
                source="Rogue"
                defense="basic Reflex"
                range="500 feet"
                area="20-foot burst"
                heightened-content="The damage increases by 2d6."
                :heightened-growth="1"
                description="A roaring blast of fire detonates at a spot you designate, dealing 6d6 fire damage."
                level="3"
                :tags="['Concentrate', 'Fire', 'Manipulate']"
                reference="Player Core p. 331" />
        </main>
        <!-- <footer>Rodapé</footer> -->
    </div>
</template>

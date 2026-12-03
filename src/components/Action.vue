<script setup>
import { Actions } from '@/enums/Actions.js';
import OneAction from './icons/OneAction.vue';
import TwoActions from './icons/TwoActions.vue';
import ThreeActions from './icons/ThreeActions.vue';
import FreeAction from './icons/FreeAction.vue';
import ReactionAction from './icons/ReactionAction.vue';

defineProps({
    value: String
});
</script>

<template>
    <div class="relative inline-flex items-center justify-center">
        <FreeAction v-if="value === Actions.FreeAction" />
        <ReactionAction v-if="value === Actions.ReactionAction" />
        <OneAction v-if="value === Actions.OneAction" />
        <TwoActions v-if="value === Actions.TwoActions" />
        <ThreeActions v-if="value === Actions.ThreeActions" />
    </div>
</template>

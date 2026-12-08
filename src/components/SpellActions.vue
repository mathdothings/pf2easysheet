<script setup>
import { Actions } from '@/enums/Actions.js';
import OneAction from './icons/OneAction.vue';
import TwoActions from './icons/TwoActions.vue';
import ThreeActions from './icons/ThreeActions.vue';
import FreeAction from './icons/FreeAction.vue';
import ReactionAction from './icons/ReactionAction.vue';

const actionIcons = {
    [Actions.FreeAction]: FreeAction,
    [Actions.ReactionAction]: ReactionAction,
    [Actions.OneAction]: OneAction,
    [Actions.TwoActions]: TwoActions,
    [Actions.ThreeActions]: ThreeActions
};

defineProps({
    actions: {
        type: Array,
        default: () => []
    }
});
</script>

<template>
    <span
        v-if="actions.length === 1"
        class="relative text-xs inline-flex items-center justify-center align-middle">
        <component :is="actionIcons[actions[0]]" />
    </span>
    <span
        v-else-if="actions.length > 1"
        class="text-xs inline-flex items-center gap-1 uppercase text-neutral-800 font-bold align-middle">
        <component :is="actionIcons[actions[0]]" />
        <span>a</span>
        <component :is="actionIcons[actions[actions.length - 1]]" />
    </span>
</template>

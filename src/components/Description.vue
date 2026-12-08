<script setup>
import SpellActions from './SpellActions.vue';

const props = defineProps({
    description: {
        type: Object, // {base: 'string', actions: [{action: Actions.OneAction, description: 'string'}]}
        required: true
    }
});
</script>
<template>
    <p class="text-sm">
        <p class="italic text-justify mb-3  px-4 py-2 bg-neutral-50 rounded-2xl">{{ description.base }}</p>
        <div class="mt-2"
            v-for="(action, index) in description.actions"
            :key="index">
            <SpellActions :actions="[action.action]" />
            <span>
                    <strong v-for="trait in action.traits"
                    :key="trait" class="ml-1">({{ trait }})</strong>
                {{ action.description }}
            </span>
        </div>
    </p>
</template>

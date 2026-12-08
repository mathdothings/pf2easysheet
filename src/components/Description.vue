<script setup>
import SpellActions from './SpellActions.vue';

const props = defineProps({
    description: {
        type: [String, Object],
        required: true
    }
});
</script>
<template>
    <p class="text-sm">
        <p class="italic text-justify mb-3">{{ description.base }}</p>
        <div
            v-for="(actionDescription, index) in description.actions"
            :key="index">
            <SpellActions :actions="[actionDescription.action]" />
            <span>
                    <strong v-for="trait in actionDescription.traits"
                    :key="trait" class="ml-1">({{ trait }})</strong>
                {{ actionDescription.description }}
            </span>
        </div>
    </p>
</template>

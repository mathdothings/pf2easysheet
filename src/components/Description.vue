<script setup>
import { computed } from 'vue';
import SpellActions from './SpellActions.vue';

const props = defineProps({
    description: {
        type: [String, Object],
        required: true
    }
});

const content = computed(() =>
    typeof props.description === 'string'
        ? { base: props.description, actions: [] }
        : props.description
);
</script>
<template>
    <p class="text-sm">
        <p class="italic text-justify mb-3">{{ content.base }}</p>
        <div
            v-for="(actionDescription, index) in content.actions"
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

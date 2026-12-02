<script setup>
import Action from './Action.vue';
import Tag from './Tag.vue';
import Description from './Description.vue';
import Heightened from './Heightened.vue';
import ClassTag from './ClassTag.vue';

defineProps({
    name: String,
    action: {
        type: String,
        default: null
    },
    traditions: Array,
    source: String,
    description: String,
    level: String,
    tags: Array,
    range: {
        type: String,
        default: null
    },
    area: {
        type: String,
        default: null
    },
    target: {
        type: String,
        default: null
    },
    heightenedContent: String,
    heightenedGrowth: Number,
    defense: String,
    reference: String
});
</script>

<template>
    <div class="border border-neutral-200 p-3 mx-2 rounded-2xl space-y-2">
        <div class="flex items-center justify-between mb-2">
            <div class="flex items-center justify-between gap-2">
                <div class="flex items-center justify-center gap-1">
                    <Action v-if="action" :value="action" />
                    <h3 class="font-bold">{{ name }}</h3>
                </div>
                <Tag v-if="level === '0'" :content="'Truque'" />
                <Tag v-else prefix="Magia " :content="level" />
            </div>
            <ClassTag :source="source" color="bg-green-100" />
        </div>
        <div class="flex flex-wrap gap-1">
            <Tag v-for="tradition in traditions" :content="tradition" />
            <Tag v-for="tag in tags" :content="tag" />
        </div>
        <Description :description="description" />
        <div class="flex items-center gap-1 text-xs">
            <p v-if="range">
                <span class="font-bold">Alcance</span> {{ range }}
            </p>
            <p v-if="area"><span class="font-bold">Área</span> {{ area }}</p>
            <p v-if="target">
                <span class="font-bold">Alvo</span> {{ target }}
            </p>
        </div>
        <p class="text-xs" v-if="defense">
            <span class="font-bold">Defesa</span> {{ defense }}
        </p>
        <Heightened :content="heightenedContent" :growth="heightenedGrowth" />
        <div class="mt-3 ml-auto w-fit">
            <p class="text-xs italic">{{ reference }}</p>
        </div>
    </div>
</template>

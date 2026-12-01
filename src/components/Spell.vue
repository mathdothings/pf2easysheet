<script setup>
import Action from './Action.vue';
import Tag from './Tag.vue';
import Description from './Description.vue';
import Heightened from './Heightened.vue';
import ClassTag from './ClassTag.vue';

defineProps({
    name: String,
    action: {
        type: Number,
        default: null
    },
    traditions: Array,
    source: String,
    description: String,
    level: String,
    tags: Array,
    range: String,
    area: String,
    heightenedContent: String,
    heightenedGrowth: Number,
    defense: String,
    reference: String
});
</script>

<template>
    <div class="border border-neutral-200 p-3 mx-2 rounded-2xl space-y-2">
        <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
                <div class="flex items-center justify-center gap-1">
                    <Action v-if="action" :value="action" />
                    <h3 class="font-bold">{{ name }}</h3>
                </div>
                <Tag prefix="Spell " :content="level" />
            </div>
            <div class="flex items-center justify-center gap-1">
                <Tag v-for="tradition in traditions" :content="tradition" />
                <ClassTag :content="source" color="bg-green-100" />
            </div>
        </div>
        <div class="flex gap-1">
            <Tag v-for="tag in tags" :content="tag" />
        </div>
        <Description :description="description" />
        <div class="flex items-center gap-1 text-xs">
            <p><span class="font-bold">Range</span> {{ range }}</p>
            <p><span class="font-bold">Area</span> {{ area }}</p>
        </div>
        <p class="text-xs" v-if="defense">
            <span class="font-bold">Defense</span> {{ defense }}
        </p>
        <Heightened :content="heightenedContent" :growth="heightenedGrowth" />
        <div class="mt-3 ml-auto w-fit">
            <Tag :content="reference" />
        </div>
    </div>
</template>

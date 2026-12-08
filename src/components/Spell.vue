<script setup>
import Tag from './Tag.vue';
import Description from './Description.vue';
import Heightened from './Heightened.vue';
import ClassTag from './ClassTag.vue';
import DescriptionSeparator from './DescriptionSeparator.vue';
import { computed } from 'vue';
import SpellLevelTag from './SpellLevelTag.vue';
import Reference from './Reference.vue';
import SpellActions from './SpellActions.vue';

const props = defineProps({
    name: String,
    actions: {
        type: Array,
        default: () => []
    },
    traditions: Array,
    source: String,
    description: String,
    level: String,
    tags: Array,
    trigger: {
        type: String,
        default: null
    },
    execution: {
        type: String,
        default: null
    },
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
    duration: {
        type: String,
        default: null
    },
    heighteneds: {
        type: Array,
        default: null
    },
    defense: String,
    fail: {
        type: String,
        default: null
    },
    success: {
        type: String,
        default: null
    },
    criticalFail: {
        type: String,
        default: null
    },
    criticalSuccess: {
        type: String,
        default: null
    },
    reference: String
});

const itHasDegreesOfSuccessOrFailure = computed(() => {
    if (props.fail && props.fail.length > 0) return true;
    if (props.criticalFail && props.criticalFail.length > 0) return true;
    if (props.success && props.success.length > 0) return true;
    if (props.criticalSuccess && props.criticalSuccess.length > 0) return true;

    return false;
});

const sortedTraditionsList = computed(() => {
    if (!props.traditions.length) return null;
    return [...props.traditions].sort((a, b) => a.localeCompare(b));
});

const sortedTagsList = computed(() => {
    if (!props.tags.length) return null;
    return [...props.tags].sort((a, b) => a.localeCompare(b));
});
</script>

<template>
    <div class="border border-neutral-200 p-3 rounded-2xl">
        <div class="flex items-center justify-between mb-2">
            <div class="flex items-center justify-between gap-2">
                <div class="flex items-center justify-center gap-1">
                    <SpellActions :actions="actions" />
                    <h3 class="font-bold text-xs uppercase">{{ name }}</h3>
                </div>
                <SpellLevelTag :level="level" />
            </div>
        </div>
        <p class="font-bold text-xs flex gap-1">
            <span
                v-for="tradition in sortedTraditionsList"
                class="text-red-900 border px-2 rounded-2xl"
                >{{ tradition }}</span
            >
        </p>
        <div class="flex flex-wrap gap-1 py-2">
            <Tag v-for="tag in sortedTagsList" :content="tag" />
        </div>
        <Description :description="description" />
        <div class="flex flex-col items-start gap-1 text-xs">
            <DescriptionSeparator />
            <p v-if="trigger">
                <span class="font-bold">Acionamento</span> {{ trigger }}
            </p>
            <p v-if="execution">
                <span class="font-bold">Execução</span> {{ execution }}
            </p>
            <p v-if="range">
                <span class="font-bold">Alcance</span> {{ range }}
            </p>
            <p v-if="area"><span class="font-bold">Área</span> {{ area }}</p>
            <p v-if="target">
                <span class="font-bold">Alvos</span> {{ target }}
            </p>
            <p v-if="duration">
                <span class="font-bold">Duração</span> {{ duration }}
            </p>
            <p class="text-xs" v-if="defense">
                <span class="font-bold">Defesa</span> {{ defense }}
            </p>
            <DescriptionSeparator v-if="itHasDegreesOfSuccessOrFailure" />
            <p v-if="success">
                <span class="font-bold">Sucesso</span> {{ success }}
            </p>
            <p v-if="criticalSuccess">
                <span class="font-bold">Sucesso Crítico</span>
                {{ criticalSuccess }}
            </p>
            <p v-if="fail"><span class="font-bold">Falha</span> {{ fail }}</p>
            <p v-if="criticalFail">
                <span class="font-bold">Falha Crítica</span> {{ criticalFail }}
            </p>
        </div>
        <DescriptionSeparator v-if="heighteneds" />
        <Heightened
            v-if="heighteneds"
            v-for="heightened in heighteneds"
            :text="heightened.text"
            :growth="heightened.growth" />
        <div class="flex items-center justify-between mt-2">
            <ClassTag :source="source" />
            <Reference :reference="reference" />
        </div>
    </div>
</template>

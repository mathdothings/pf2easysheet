<script setup>
defineProps({
    traditionsList: Array
});
</script>

<template>
    <div class="text-xs flex flex-wrap gap-0.5">
        <span
            v-for="tradition in traditionsList"
            class="text-white bg-red-900 border px-3 py-1 rounded-2xl"
            >{{ tradition }}</span
        >
    </div>
</template>

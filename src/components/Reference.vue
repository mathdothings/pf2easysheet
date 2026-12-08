<script setup>
defineProps({
    reference: String
});
</script>

<template>
    <p class="w-fit text-xs text-right italic">
        {{ reference }}
    </p>
</template>

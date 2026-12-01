<script setup>
import { Icon } from '@iconify/vue';
import Searchbar from './Searchbar.vue';
</script>

<template>
    <nav class="bg-black text-white rounded-b-2xl px-2 py-4 w-full">
        <div class="flex items-center justify-between mx-2">
            <div class="flex items-center justify-center gap-2">
                <Icon
                    icon="lucide-extended:circle-user-filled"
                    class="size-7" />
                <p class="text-sm">Wigglif</p>
            </div>
            <Searchbar />
        </div>
    </nav>
</template>

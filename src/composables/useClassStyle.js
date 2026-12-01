import { computed } from 'vue';

const STYLES = {
    druid: {
        backgroundColor: 'bg-green-100',
        color: 'text-green-800',
        icon: 'game-icons:bear-head'
    },
    druida: {
        backgroundColor: 'bg-green-100',
        color: 'text-green-800',
        icon: 'game-icons:bear-head'
    },
    mage: {
        backgroundColor: 'bg-blue-100',
        color: 'text-blue-800',
        icon: 'game-icons:pointy-hat'
    },
    mago: {
        backgroundColor: 'bg-blue-100',
        color: 'text-blue-800',
        icon: 'game-icons:pointy-hat'
    },
    sorcerer: {
        backgroundColor: 'bg-purple-100',
        color: 'text-purple-800',
        icon: 'game-icons:rough-wound'
    },
    feiticeiro: {
        backgroundColor: 'bg-purple-100',
        color: 'text-purple-800',
        icon: 'game-icons:rough-wound'
    },
    warrior: {
        backgroundColor: 'bg-red-100',
        color: 'text-red-800',
        icon: 'game-icons:relic-blade'
    },
    guerreiro: {
        backgroundColor: 'bg-red-100',
        color: 'text-red-800',
        icon: 'game-icons:relic-blade'
    },
    rogue: {
        backgroundColor: 'bg-orange-100',
        color: 'text-orange-800',
        icon: 'game-icons:plain-dagger'
    },
    ladino: {
        backgroundColor: 'bg-orange-100',
        color: 'text-orange-800',
        icon: 'game-icons:plain-dagger'
    }
};

const FALLBACK = {
    backgroundColor: 'bg-neutral-100',
    color: 'text-neutral-800',
    icon: 'game-icons:jigsaw-piece'
};

export function useClassStyle(source) {
    const style = computed(() => {
        const key = source.trim().toLowerCase();
        return STYLES[key] ?? { ...FALLBACK };
    });

    return { style };
}

import { computed } from 'vue';
import { Classes } from '@/enums/Classes';

const STYLES = Object.freeze({
    [Classes.Bard]: {
        backgroundColor: 'bg-green-100',
        color: 'text-green-800',
        icon: 'game-icons:cherry'
    },
    [Classes.Warlock]: {
        backgroundColor: 'bg-purple-100',
        color: 'text-purple-800',
        icon: 'game-icons:rough-wound'
    },
    [Classes.Cleric]: {
        backgroundColor: 'bg-yellow-100',
        color: 'text-yellow-800',
        icon: 'game-icons:prayer'
    },
    [Classes.Druid]: {
        backgroundColor: 'bg-green-100',
        color: 'text-green-800',
        icon: 'game-icons:cherry'
    },
    [Classes.Fighter]: {
        backgroundColor: 'bg-red-100',
        color: 'text-red-800',
        icon: 'game-icons:relic-blade'
    },
    [Classes.Rogue]: {
        backgroundColor: 'bg-orange-100',
        color: 'text-orange-800',
        icon: 'game-icons:plain-dagger'
    },
    [Classes.Wizard]: {
        backgroundColor: 'bg-blue-100',
        color: 'text-blue-800',
        icon: 'game-icons:pointy-hat'
    },
    [Classes.Ranger]: {
        backgroundColor: 'bg-emerald-100',
        color: 'text-emerald-800',
        icon: 'game-icons:bow-arrow'
    }
});

const FALLBACK = Object.freeze({
    backgroundColor: 'bg-neutral-100',
    color: 'text-neutral-800',
    icon: 'game-icons:jigsaw-piece'
});

export function useClassStyle(source) {
    const style = computed(() => {
        return STYLES[source] ?? { ...FALLBACK };
    });

    return { style };
}

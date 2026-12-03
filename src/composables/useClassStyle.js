import { computed } from 'vue';
import { Classes } from '@/enums/Classes';

const STYLES = Object.freeze({
    [Classes.Bardo]: {
        name: 'Bardo',
        backgroundColor: 'bg-green-100',
        color: 'text-green-800',
        icon: 'game-icons:cherry'
    },
    [Classes.Bruxo]: {
        name: 'Bruxo',
        backgroundColor: 'bg-purple-100',
        color: 'text-purple-800',
        icon: 'game-icons:rough-wound'
    },
    [Classes.Clérigo]: {
        name: 'Clérigo',
        backgroundColor: 'bg-yellow-100',
        color: 'text-yellow-800',
        icon: 'game-icons:prayer'
    },
    [Classes.Druida]: {
        name: 'Druida',
        backgroundColor: 'bg-green-100',
        color: 'text-green-800',
        icon: 'game-icons:cherry'
    },
    [Classes.Guerreiro]: {
        name: 'Guerreiro',
        backgroundColor: 'bg-red-100',
        color: 'text-red-800',
        icon: 'game-icons:relic-blade'
    },
    [Classes.Ladino]: {
        name: 'Ladino',
        backgroundColor: 'bg-orange-100',
        color: 'text-orange-800',
        icon: 'game-icons:plain-dagger'
    },
    [Classes.Mago]: {
        name: 'Mago',
        backgroundColor: 'bg-blue-100',
        color: 'text-blue-800',
        icon: 'game-icons:pointy-hat'
    },
    [Classes.Patrulheiro]: {
        name: 'Patrulheiro',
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
        const key = source.trim().toLowerCase();
        return STYLES[key] ?? { ...FALLBACK };
    });

    return { style };
}

<script setup>
import { computed, ref } from 'vue';
import Menu from '@/components/Menu.vue';
import Spell from '@/components/Spell.vue';
import { Actions } from '@/enums/Actions';
import { SpellLevel } from '@/enums/SpellLevel';
import { Classes } from '@/enums/Classes';

const character = {
    name: 'Wigglif Pata Seca',
    class: Classes.Druid,
    image: '/src/assets/wigglif-image.jpeg',
    canPrepareSpells: true
};
const spells = [
    {
        name: 'Arco Elétrico',
        actions: [Actions.TwoActions],
        level: SpellLevel.Cantrip,
        traditions: ['Arcana', 'Primal'],
        tags: ['Truque', 'Concentração', 'Eletricidade', 'Manuseio'],
        source: Classes.Druid,
        defense: 'Reflexos básico',
        range: '9 metros',
        target: '1 ou 2 criaturas',
        description: {
            base: 'Um arco de relâmpago salta de um alvo para outro. Cada alvo sofre 2d4 de dano de eletricidade, com direito a um salvamento básico de Reflexos.'
        },
        heighteneds: [{ text: 'O dano aumenta em 1d4.', growth: 1 }],
        reference: 'Livro do Jogador p. 315'
    },
    {
        name: 'Garra Retalhadora',
        actions: [Actions.TwoActions],
        level: SpellLevel.Cantrip,
        traditions: ['Arcana', 'Primal'],
        tags: ['Ataque', 'Concentração', 'Manuseio', 'Truque Mágico'],
        source: Classes.Druid,
        defense: 'CA',
        range: 'toque',
        target: '1 criatura',
        description: {
            base: 'Você transforma temporariamente seu membro em um apêndice com garras. Faça um teste de ataque com magia corpo a corpo contra a CA do alvo. Se acertar, você causa 2d6 de dano cortante ou 2d6 de dano perfurante, além de 2 de dano persistente de sangramento. Com um sucesso crítico, você causa o dobro do dano, incluindo o de sangramento.'
        },
        heighteneds: [
            {
                text: 'O dano aumenta em 1d6 e o dano persistente de sangramento em 1.',
                growth: 1
            }
        ],
        reference: 'Livro do Jogador p. 342'
    },
    {
        name: 'Estabilizar',
        actions: [Actions.TwoActions],
        level: SpellLevel.Cantrip,
        traditions: ['Divina', 'Primal'],
        tags: ['Concentração', 'Cura', 'Manuseio', 'Truque', 'Vitalidade'],
        source: Classes.Druid,
        range: '9 metros',
        target: '1 criatura morrendo',
        description: {
            base: 'Energia vital fecha as portas da morte. O alvo perde a condição morrendo (mas permanece inconsciente e com 0 PV).'
        },
        reference: 'Livro do Jogador p. 334'
    },
    {
        name: 'Luz',
        actions: [Actions.TwoActions],
        level: SpellLevel.Cantrip,
        traditions: ['Arcana', 'Divina', 'Ocultista', 'Primal'],
        tags: ['Truque', 'Concentração', 'Luz', 'Manuseio'],
        source: Classes.Druid,
        range: '36 metros',
        duration: 'até as suas próximas preparações diárias',
        description: {
            base: 'Você cria um orbe de luz que emite luz forte em um raio de 6 metros (e luz fraca pelos próximos 6 metros), na cor que você quiser. Se criar a luz no mesmo espaço de uma criatura voluntária, você pode anexar a luz a ela, fazendo com que o orbe flutue perto dessa cria- tura enquanto esta se mover. Você pode Sustentar esta Magia para mover a luz até 18 metros; você pode anexá-la ou desanexá-la de uma criatura como parte desse movimento. Você pode Dispensar esta magia. Se você Conjurar esta Magia enquanto já tiver quatro magias luz ativas, precisará escolher uma das já existentes para encerrar.'
        },
        heighteneds: [
            {
                text: 'O orbe emite luz forte em um raio de 18 metros (e luz fraca pelos próximos 18 metros).',
                growth: 4
            }
        ],
        reference: 'Livro do Jogador p. 346'
    },
    {
        name: 'Detectar Magia',
        actions: [Actions.TwoActions],
        level: SpellLevel.Cantrip,
        traditions: ['Arcana', 'Divina', 'Ocultista', 'Primal'],
        tags: ['Concentração', 'Detecção', 'Manuseio', 'Truque'],
        source: Classes.Druid,
        area: 'emanação de 9 metros',
        description: {
            base: 'Você emite um pulso que registra a presença de magia. Isso só indi- ca a presença ou ausência de magia. É possível optar por ignorar a magia da qual se tem plena consciência, como as de itens mágicos e magias contínuas suas e dos seus aliados. Você detecta magias de ilusão apenas se o efeito dela for de um ranque menor do que o de detectar magia. No entanto, itens que têm uma aura de ilusão, mas não têm aparência enganosa (como uma poção de invisibilidade) costumam ser detectados normalmente.'
        },
        heighteneds: [
            {
                text: 'Você descobre o ranque ou nível do efeito mágico mais poderoso que a magia detectar, ao critério do Mestre.',
                growth: 3
            },
            {
                text: 'Como no 3º ranque, mas você também identifica a fonte da magia de ranque mais alto. Como ocorre com um sentido impreciso, você não descobre a localização exata, mas pode restringir a fonte a um cubo com 1,5 metro de lado (ou o mais próximo, se for maior que isso).',
                growth: 4
            }
        ],
        reference: 'Livro do Jogador p. 330'
    },
    {
        name: 'Agredir com Detritos',
        actions: [Actions.TwoActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Arcana', 'Primal'],
        tags: ['Concentração', 'Manuseio', 'Terra'],
        source: Classes.Druid,
        description: {
            base: 'Uma rajada de pedras pesadas voa em sua frente. Esses detritos causam 2d4 de dano contundente em cada criatura que estiver na área. Todas elas precisam fazer um salvamento de Reflexos.'
        },
        area: 'Cone de 4,5 metros',
        defense: 'Reflexos',
        heighteneds: [
            {
                text: 'O dano aumenta em 2d4.',
                growth: 1
            }
        ],
        criticalSuccess: 'A criatura não é afetada.',
        success: 'A criatura sofre metade do dano.',
        fail: 'A criatura sofre o dano inteiro e é empurrada 1,5 metro para longe de você.',
        criticalFail:
            'A criatura sofre o dobro do dano e é empurrada 3 metros para longe de você.',
        reference: 'Livro do Jogador p. 314'
    },
    {
        name: 'Alarme',
        actions: [Actions.NoAction],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Arcana', 'Divina', 'Ocultista', 'Primal'],
        tags: ['Concentração', 'Manuseio'],
        source: Classes.Druid,
        description: {
            base: 'Você protege uma área para alertá-lo quando criaturas entrarem nela sem a sua permissão. Ao conjurar alarme, escolha uma se- nha. Sempre que uma criatura corpórea Pequena ou maior entra na área da magia sem falar a senha, alarme envia um alerta mental (nesse caso a magia adquire o traço mental) ou um alarme sonoro com o som e volume de um sino de mão (adquirindo o traço auditivo). Ambas as opções acordam você automatica- mente, e o sino permite que todas as criaturas que estiverem na área façam um teste de Percepção CD 15 para acordar. Cria- turas cientes do alarme precisam fazer um teste de Furtividade contra a CD da magia para não o acionarem quando entrarem na área.'
        },
        execution: '10 minutos',
        duration: '8 horas',
        range: 'toque',
        area: 'explosão de 6 metros',
        heighteneds: [
            {
                text: 'Você pode especificar um acionamento para quais tipos de criaturas soam a magia alarme, conforme descrito em Determinando acionamentos, na página 303.',
                growth: 3
            }
        ],
        reference: 'Livro do Jogador p. 314'
    },
    {
        name: 'Arma Rúnica',
        actions: [Actions.TwoActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Arcana', 'Divina', 'Ocultista', 'Primal'],
        tags: ['Concentração', 'Manuseio'],
        source: Classes.Druid,
        description: {
            base: 'A arma brilha com magia enquanto runas temporárias surgem nela. O alvo torna-se uma arma +1 impactante, recebendo +1 de bônus de item nos testes de ataque e aumentando a quantidade de dados de dano para dois.'
        },
        duration: '1 minuto',
        range: 'toque',
        target: '1 arma desapossada ou empunhada por uma criatura voluntária',
        heighteneds: [
            {
                text: 'A arma é +2 impactante maior.',
                growth: 6
            },
            {
                text: 'A arma é +3 impactante superior.',
                growth: 9
            }
        ],
        reference: 'Livro do Jogador p. 315'
    },
    {
        name: 'Armadura Mística',
        actions: [Actions.TwoActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Arcana', 'Divina', 'Ocultista', 'Primal'],
        tags: ['Concentração', 'Manuseio'],
        source: Classes.Druid,
        description: {
            base: 'Você se protege com uma energia mágica cintilante, recebendo +1 de bônus de item na CA e um modificador máximo de Destreza de +5. Enquanto estiver equipado com armadura mística, você usa sua proficiência sem armadura para calcular a CA.'
        },
        duration: 'até as suas próximas preparações diárias',
        heighteneds: [
            {
                text: 'Você recebe +1 de bônus de item em testes de salvamento.',
                growth: 4
            },
            {
                text: 'O bônus de item na CA aumenta para +2 e você recebe +1 de bônus de item em testes de salvamento.',
                growth: 6
            },
            {
                text: 'O bônus de item na CA aumenta para +2 e você recebe +2 de bônus de item em testes de salvamento.',
                growth: 8
            },
            {
                text: 'O bônus de item na CA aumenta para +3 e você recebe +3 de bônus de item em testes de salvamento',
                growth: 10
            }
        ],
        reference: 'Livro do Jogador p. 316'
    },
    {
        name: 'Bolha de Ar',
        actions: [Actions.ReactionAction],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Arcana', 'Divina', 'Primal'],
        tags: ['Ar', 'Concentração'],
        source: Classes.Druid,
        description: {
            base: 'Uma bolha de ar puro aparece ao redor da cabeça do alvo, permitindo que ele respire normalmente. O efeito se encerra assim que o alvo retornar a um ambiente onde possa respirar normalmente.'
        },
        trigger:
            'Uma criatura que estiver dentro da distância entra em um ambiente em que não consegue respirar.',
        range: '18 metros',
        target: 'criatura acionadora',
        duration: '1 minuto',
        reference: 'Livro do Jogador p. 319'
    },
    {
        name: 'Bons Ventos',
        actions: [Actions.TwoActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Arcana', 'Primal'],
        tags: ['Ar', 'Concentração', 'Manuseio'],
        source: Classes.Druid,
        description: {
            base: 'O vento às suas costas o empurra em busca de novos horizontes. Você recebe +3 metros de bônus de estado na sua Velocidade.'
        },
        duration: '1 hora',
        reference: 'Livro do Jogador p. 320'
    },
    {
        name: 'Carga de Formiga',
        actions: [Actions.TwoActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Arcana', 'Primal'],
        tags: ['Concentração', 'Manuseio'],
        source: Classes.Druid,
        description: {
            base: 'Você reforça o sistema músculo esquelético do alvo para aguentar mais peso. O alvo pode carregar 3 Volumes a mais do que o normal antes de ficar sobrecarregado e até um máximo de 6 Volumes a mais.'
        },
        range: 'toque',
        target: '1 criatura',
        duration: '8 horas',
        reference: 'Livro do Jogador p. 321'
    },
    {
        name: 'Cativar',
        actions: [Actions.TwoActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Arcana', 'Ocultista', 'Primal'],
        tags: [
            'Concentração',
            'Emoção',
            'Incapacitação',
            'Manuseio',
            'Mental',
            'Sutil'
        ],
        source: Classes.Druid,
        description: {
            base: 'Para o alvo, suas palavras são como mel e seu rosto parece banhado por uma névoa feita de sonhos. Ele precisa fazer um salvamento de Vontade, com +4 de bônus de circunstância se você ou seus aliados o ameaçaram ou usaram ações hostis recentemente contra ele. Você pode Dispensar esta magia. Se você usar qualquer ação hostil contra o alvo, esta magia se encerra. Quando ela se encerrar, o alvo não necessariamente percebe que foi cativado, a menos que a amizade dele com você ou as ações que você o convenceu a tomar entrem em conflito com expectativas que ele tem, o que significa que você poderia potencialmente convencer o alvo a continuar sendo seu amigo por meios mundanos.'
        },
        range: '9 metros',
        target: '1 criatura',
        duration: '1 hora',
        defense: 'Vontade',
        criticalSuccess:
            'O alvo não é afetado e percebe que você tentou cativá-lo.',
        success:
            'O alvo não é afetado, mas pensa que sua magia foi algo inofensivo em vez de cativar, a menos que ele a identifique (ver “Identificando magias”, p. 303).',
        fail: 'A atitude do alvo em relação a você fica amistosa. Se ela já for amistosa, torna-se prestativa. Ela não pode usar ações hostis contra você.',
        criticalFail:
            'A atitude do alvo em relação a você fica prestativa e ele não pode usar ações hostis contra você.',
        heighteneds: [
            {
                text: 'A magia dura até as suas próximas preparações diárias.',
                growth: 4
            },
            {
                text: 'A magia dura até as suas próximas preparações diárias e você pode visar até 10 criaturas.',
                growth: 8
            }
        ],
        reference: 'Livro do Jogador p. 322'
    },
    {
        name: 'Convocar Animal',
        actions: [Actions.ThreeActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Arcana', 'Primal'],
        tags: ['Concentração', 'Convocação', 'Manuseio'],
        source: Classes.Druid,
        description: {
            base: 'Você conjura uma criatura para lutar por você. Ela precisa ter o traço animal e nível -1.'
        },
        range: '9 metros',
        duration: 'sustentada por até 1 minuto',
        heighteneds: [
            { text: 'Conforme listado no traço convocação (p. 325).' }
        ],
        reference: 'Livro do Jogador p. 325'
    },
    {
        name: 'Convocar Fada',
        actions: [Actions.ThreeActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Ocultista', 'Primal'],
        tags: ['Concentração', 'Convocação', 'Manuseio'],
        source: Classes.Druid,
        description: {
            base: 'Você conjura uma criatura para lutar por você. Ela precisa ter otraço fada e nível -1.'
        },
        range: '9 metros',
        duration: 'sustentada por até 1 minuto',
        heighteneds: [
            { text: 'Conforme listado no traço convocação (p. 325).' }
        ],
        reference: 'Livro do Jogador p. 326'
    },
    {
        name: 'Convocar Planata ou Fungo',
        actions: [Actions.ThreeActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Primal'],
        tags: ['Concentração', 'Convocação', 'Manuseio'],
        source: Classes.Druid,
        description: {
            base: 'Você conjura uma criatura para lutar por você. Ela precisa ter o traço fungo ou planta e nível -1.'
        },
        range: '9 metros',
        duration: 'sustentada por até 1 minuto',
        heighteneds: [
            { text: 'Conforme listado no traço convocação (p. 325).' }
        ],
        reference: 'Livro do Jogador p. 326'
    },
    {
        name: 'Corpo Rúnico',
        actions: [Actions.ThreeActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Arcana', 'Divina', 'Ocultista', 'Primal'],
        tags: ['Concentração', 'Manuseio'],
        source: Classes.Druid,
        description: {
            base: 'Runas brilhantes surgem no corpo do alvo. Todos os ataques desarmados dele tornam-se ataques desarmados +1 impactantes, recebendo +1 de bônus de item nos testes de ataque e aumentando a quantidade de dados de dano para dois.'
        },
        range: 'toque',
        target: '1 criatura voluntária',
        duration: '1 minuto',
        heighteneds: [
            {
                text: 'Os ataques desarmados são +2 impactantes maior.',
                growth: 6
            },
            {
                text: 'Os ataques desarmados são +3 impactantes superior.',
                growth: 9
            }
        ],
        reference: 'Livro do Jogador p. 327'
    },
    {
        name: 'Criar Água',
        actions: [Actions.ThreeActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Arcana', 'Divina', 'Primal'],
        tags: ['Água', 'Concentração', 'Manuseio'],
        source: Classes.Druid,
        description: {
            base: 'Ao colocar suas mãos em concha, água começa a fluir delas. Você cria 8 litros de água. Se ninguém beber, ela evapora após 1 dia.'
        },
        range: '0 metro',
        reference: 'Livro do Jogador p. 327'
    },
    {
        name: 'Curar',
        actions: [Actions.OneAction, Actions.TwoActions, Actions.ThreeActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Divina', 'Primal'],
        tags: ['Cura', 'Manuseio', 'Vitalidade'],
        source: Classes.Druid,
        description: {
            base: 'Você canaliza a energia vital para curar os vivos ou ferir os mortos-vivos. Se o alvo for uma criatura viva voluntária, você recupera 1d8 PVs dela. Se o alvo for um morto-vivo, você causa 1d8 de dano vital, com direito a um teste básico de Fortitude. A quantidade de ações que você gastar ao Conjurar esta Magia determina alvos, distância, área e outros parâmetros.',
            actions: [
                {
                    action: Actions.OneAction,
                    description: 'Esta magia tem distância de toque.'
                },
                {
                    action: Actions.TwoActions,
                    traits: ['concentração'],
                    description:
                        'Esta magia tem 9 metros de distância. Se você estiver curando uma criatura viva, aumente os PVs restaurados em 8.'
                },
                {
                    action: Actions.ThreeActions,
                    traits: ['concentração'],
                    description:
                        'Você dispersa energia vital em uma emanação de 9 metros. Isso tem como alvo todas as criaturas vivas e mortas-vivas que estiverem na área.'
                }
            ]
        },
        range: 'varia',
        target: '1 criatura viva voluntária ou 1 criatura morta-viva',
        heighteneds: [
            {
                text: 'A quantidade de cura ou dano aumenta em 1d8, e a cura extra para a versão de 2 ações aumenta em 8.',
                growth: 1
            }
        ],
        reference: 'Livro do Jogador p. 330'
    },
    {
        name: 'Detectar Veneno',
        actions: [Actions.TwoActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Divina', 'Primal'],
        tags: ['Incomum', 'Manuseio', 'Vitalidade'],
        source: Classes.Druid,
        description: {
            base: 'Você detecta se uma criatura é peçonhenta ou venenosa ou se um objeto é venenoso ou foi envenenado. Não é possível verificar se o alvo é venenoso de várias maneiras, nem descobre o tipo ou tipos de veneno. Algumas substâncias, como o chumbo e o álcool, são venenosas e, portanto, mascaram outros venenos.'
        },
        range: '9 metros',
        target: '1 objeto ou criatura',
        heighteneds: [
            {
                text: 'Você descobre a quantidade e os tipos de veneno.',
                growth: 2
            }
        ],
        reference: 'Livro do Jogador p. 330'
    },
    {
        name: 'Emendar',
        actions: [Actions.NoAction],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Divina', 'Primal'],
        tags: ['Concentração', 'Manuseio'],
        source: Classes.Druid,
        description: {
            base: 'Você repara o item alvo. Você restaura 5 PVs do item por ranque de magia, potencialmente removendo a condição quebrado se isso ultrapassar o Limiar de Quebra dele. Não é possível substituir partes perdidas ou reparar objetos destruídos por completo.'
        },
        range: 'toque',
        target: 'objeto mundano de Volume leve ou menor',
        heighteneds: [
            {
                text: 'Você pode visar um objeto mundano de Volume 1 ou menos.',
                growth: 2
            },
            {
                text: 'Você pode visar um objeto não mágico de Volume 2 ou menos ou um objeto mágico de Volume 1 ou menos.',
                growth: 3
            }
        ],
        reference: 'Livro do Jogador p. 332'
    },
    {
        name: 'Empurrão Hidráulico',
        actions: [Actions.TwoActions],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Arcana', 'Divina', 'Ocultista', 'Primal'],
        tags: ['Concentração', 'Manuseio'],
        source: Classes.Druid,
        description: {
            base: 'Você convoca uma poderosa rajada de água pressurizada, que atinge o alvo e o empurra para trás. Faça um teste de ataque com magia à distância.'
        },
        range: '18 metros',
        target: '1 criatura ou objeto desapossado',
        defense: 'CA',
        criticalSuccess:
            'O alvo sofre 6d6 de dano contundente e é empurrado 3 metros para trás.',
        success:
            'O alvo sofre 3d6 de dano contundente e é empurrado 1,5 metro para trás.',
        heighteneds: [
            {
                text: 'O dano contundente aumenta em 2d6',
                growth: 1
            }
        ],
        reference: 'Livro do Jogador p. 333'
    },
    {
        name: 'Esconderijo de Companheiro',
        actions: [Actions.OneAction],
        level: SpellLevel.SpellLevelOne,
        traditions: ['Arcana', 'Divina', 'Ocultista', 'Primal'],
        tags: ['Extradimensional', 'Manuseio'],
        source: Classes.Druid,
        description: {
            base: 'Você abre seu manto ou cria uma abertura com as mãos, colocando o alvo em uma dimensão de bolso grande o suficiente apenas para o conforto básico dele. Nenhuma outra criatura pode entrar nesse espaço extradimensional, e o alvo pode levar objetos apenas se tiverem sido feitos para serem usados por uma criatura do tipo dele. O espaço contém água, ar e comida suficiente para sustentar o alvo enquanto esta magia durar. Você pode Dispensar esta magia. Esta magia também se encerra se você morrer ou entrar em um espaço extradimensional. Quando esta magia se encerrar, o alvo reaparece no espaço desocupado mais próximo (fora de qualquer espaço extradimensional que você possa ter entrado).'
        },
        duration: '8 horas',
        range: 'toque',
        target: '1 criatura voluntária que seja sua companheira',
        reference: 'Livro do Jogador p. 334'
    }
];
const traits = [];
const animalCompanions = [];

const activeFilter = ref({ type: 'name', value: '' });
const sortAscending = ref(true);
const selectedSection = ref('spells');

function compareSpellLevels(a, b) {
    const levelA = a === SpellLevel.Cantrip ? 0 : Number(a);
    const levelB = b === SpellLevel.Cantrip ? 0 : Number(b);
    return levelA - levelB;
}

const levels = computed(() =>
    [...new Set(spells.map((spell) => spell.level))].sort(compareSpellLevels)
);

const tags = computed(() =>
    [...new Set(spells.flatMap((spell) => spell.tags))].sort((a, b) =>
        a.localeCompare(b)
    )
);

const filteredSpells = computed(() => {
    const filterValue = activeFilter.value.value.trim().toLocaleLowerCase();

    return spells
        .filter((spell) => {
            if (!filterValue) return true;

            if (activeFilter.value.type === 'name') {
                return spell.name.toLocaleLowerCase().includes(filterValue);
            }
            if (activeFilter.value.type === 'level') {
                return spell.level.toLocaleLowerCase() === filterValue;
            }
            return spell.tags.some(
                (tag) => tag.toLocaleLowerCase() === filterValue
            );
        })
        .sort((a, b) => {
            const sortDirection = sortAscending.value ? 1 : -1;

            if (!filterValue) {
                const levelOrder =
                    compareSpellLevels(a.level, b.level) * sortDirection;
                if (levelOrder !== 0) return levelOrder;
            }

            return a.name.localeCompare(b.name) * sortDirection;
        });
});

function applyFilter(filter) {
    activeFilter.value = filter;
}
</script>

<template>
    <div class="flex flex-col min-h-dvh text-neutral-800">
        <header class="sticky top-0 z-10">
            <Menu
                :character="character"
                :filter-type="activeFilter.type"
                :filter-value="activeFilter.value"
                :levels="levels"
                :tags="tags"
                :sort-ascending="sortAscending"
                :section="selectedSection"
                @apply-filter="applyFilter"
                @update:section="selectedSection = $event"
                @update:sort-ascending="sortAscending = $event" />
        </header>
        <main class="flex flex-col flex-1 gap-2 my-2">
            <template v-if="selectedSection === 'spells'">
                <div class="flex items-center gap-1 mx-3">
                    <p
                        class="text-white text-xs bg-black px-3 py-1 rounded-2xl w-fit">
                        Magias
                    </p>
                    <p
                        class="text-white text-xs bg-black px-3 py-1 rounded-2xl w-fit">
                        {{ filteredSpells.length }}
                    </p>
                </div>
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-2 mx-2">
                    <Spell
                        v-for="spell in filteredSpells"
                        :key="spell.name"
                        :name="spell.name"
                        :actions="spell.actions"
                        :cantrip="spell.cantrip"
                        :level="spell.level"
                        :traditions="spell.traditions"
                        :source="spell.source"
                        :description="spell.description"
                        :tags="spell.tags"
                        :trigger="spell.trigger"
                        :execution="spell.execution"
                        :range="spell.range"
                        :target="spell.target"
                        :area="spell.area"
                        :duration="spell.duration"
                        :heighteneds="spell.heighteneds"
                        :defense="spell.defense"
                        :fail="spell.fail"
                        :critical-fail="spell.criticalFail"
                        :success="spell.success"
                        :critical-success="spell.criticalSuccess"
                        :reference="spell.reference" />
                    <p
                        v-if="filteredSpells.length === 0"
                        class="mx-2 text-sm text-neutral-500 italic">
                        Nenhuma magia encontrada.
                    </p>
                </div>
            </template>

            <template
                v-if="selectedSection === 'traits'"
                class="mx-4 text-sm text-neutral-500">
                <p
                    class="ml-2 text-white text-xs bg-black px-3 py-1 rounded-2xl w-fit">
                    Talentos
                </p>
                <p class="mx-2 text-sm text-neutral-500 italic">
                    Talentos estarão disponíveis em breve.
                </p>
            </template>
            <template
                v-if="selectedSection === 'animal-companions'"
                class="mx-4 text-sm text-neutral-500">
                <p
                    class="ml-2 text-white text-xs bg-black px-3 py-1 rounded-2xl w-fit">
                    Companheiros Animais & Familiares
                </p>
                <p class="mx-2 text-sm text-neutral-500 italic">
                    Companheiros Animais e Familiares estarão disponíveis em
                    breve.
                </p>
            </template>
        </main>
        <!-- <Footer /> -->
    </div>
</template>

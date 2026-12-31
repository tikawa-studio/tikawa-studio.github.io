import type { Lang } from '../i18n/ui';

/** "How to play" pages. The rules come from each game's own rules screen; change them together. */
export interface HowTo {
  description: string;
  intro: string;
  sections: { title: string; items: string[] }[];
}

export const howTos: Partial<Record<string, Record<Lang, HowTo>>> = {
  takitik: {
    fr: {
      description: 'Les règles de Takitik, le jeu de pions et de cartes en équipe : sortir un pion, les cartes spéciales, la maison et la fin de partie.',
      intro: 'Voici les règles françaises à quatre joueurs, en deux équipes de deux. À six, on joue en trois équipes. Le jeu contient aussi les règles suisses, les règles allemandes et une variante au jeu de cartes classique.',
      sections: [
        { title: 'Le but', items: ['Vous et votre partenaire, assis en face de vous, jouez contre deux adversaires.', 'La première équipe qui fait le tour du plateau et rentre ses 8 pions dans ses maisons gagne.'] },
        { title: 'Les cartes', items: ['Chacun reçoit 4 cartes par donne.', 'Au début de chaque donne, vous donnez une carte à votre partenaire, face cachée.', 'À votre tour, vous jouez une carte. Elle s’utilise en entier : un 12 fait avancer un pion de 12 cases exactement, sinon elle ne peut pas être jouée.'] },
        { title: 'Sortir un pion', items: ['Le 1 et le 10 font sortir un pion de la réserve sur la case de départ.', 'Un pion qui vient de sortir porte un cadenas : personne ne peut le dépasser ni le prendre tant qu’il n’a pas bougé. Seul son propriétaire peut le permuter.'] },
        { title: 'Avancer et prendre', items: ['Les autres cartes font avancer un pion du nombre de cases indiqué, et vous pouvez sauter par-dessus les pions.', 'Un pion qui termine sur une case occupée renvoie l’autre pion à sa réserve, même s’il est de votre équipe.'] },
        { title: 'Les cartes spéciales', items: ['-4 : le pion recule de 4 cases.', '7 : les 7 pas se partagent entre plusieurs pions. Tous les pions traversés retournent à la réserve, même les vôtres.', 'Permuter : un de vos pions échange sa place avec n’importe quel autre pion du circuit.', 'Joker : il remplace n’importe quelle carte.'] },
        { title: 'La maison', items: ['Après un tour complet, un pion entre dans sa maison, devant sa case de départ. Il faut le compte exact ; sinon, il continue son tour.', 'Dans la maison, on ne saute pas par-dessus un pion.'] },
        { title: 'Quand on ne peut pas jouer', items: ['Si aucune carte ne peut être jouée en entier, vous défaussez une carte quand un de vos pions est sur le circuit, et toute votre main sinon.'] },
        { title: 'La fin de la partie', items: ['Quand vos 4 pions sont rentrés, vous jouez ceux de votre partenaire pour l’aider à finir.'] },
      ],
    },
    en: {
      description: 'The rules of Takitik, the team game of pawns and cards: getting a pawn out, the special cards, the home and the end of the game.',
      intro: 'These are the French rules for four players, in two teams of two. With six players, there are three teams. The game also has the Swiss rules, the German rules and a variant played with a classic deck of cards.',
      sections: [
        { title: 'The goal', items: ['You and your partner, seated opposite you, play against two opponents.', 'The first team to go round the board and bring its 8 pawns home wins.'] },
        { title: 'The cards', items: ['Each player gets 4 cards per deal.', 'At the start of each deal, you give one card to your partner, face down.', 'On your turn, you play one card. It is used in full: a 12 moves a pawn exactly 12 spaces, otherwise it cannot be played.'] },
        { title: 'Getting a pawn out', items: ['The 1 and the 10 bring a pawn out of the reserve onto the start space.', 'A pawn that has just come out wears a padlock: nobody can pass or capture it until it has moved. Only its owner can swap it.'] },
        { title: 'Moving and capturing', items: ['The other cards move a pawn the number of spaces shown, and you may jump over pawns.', 'A pawn that ends on an occupied space sends the other pawn back to its reserve, even if it is on your team.'] },
        { title: 'Special cards', items: ['-4: a pawn moves 4 spaces back.', '7: the 7 steps can be split between several pawns. Every pawn passed over goes back to its reserve, even your own.', 'Swap: one of your pawns trades places with any other pawn on the track.', 'Joker: it stands for any card.'] },
        { title: 'The home', items: ['After a full lap, a pawn enters its home, in front of its start space. It needs the exact count; otherwise, it keeps going around the track.', 'Inside the home, nobody jumps over a pawn.'] },
        { title: 'When you cannot play', items: ['If no card can be played in full, you discard one card when one of your pawns is on the track, and your whole hand otherwise.'] },
        { title: 'The end of the game', items: ['Once your 4 pawns are home, you play your partner’s pawns to help them finish.'] },
      ],
    },
  },
  kategorik: {
    fr: {
      description: 'Comment jouer à Kategorik : poser les catégories, ranger les cartes, utiliser la pioche et compter ses coups.',
      intro: 'Chaque carte porte un mot, une image, ou les deux. Retrouvez les catégories cachées et rangez chaque carte avec la sienne avant la fin des coups.',
      sections: [
        { title: 'Les cartes', items: ['La carte catégorie porte une icône et un nom. Les autres portent un mot, une image, ou les deux.'] },
        { title: 'Ranger les cartes', items: ['Posez d’abord une carte catégorie sur un emplacement vide, en haut.', 'Ses cartes la rejoignent ensuite : touchez la carte puis sa place, ou faites-la glisser.', 'Quand toutes les cartes y sont, la catégorie s’envole et libère l’emplacement.'] },
        { title: 'Les colonnes', items: ['Une carte se pose sur une carte de la même catégorie. Une colonne vide accepte n’importe quelle carte.', 'Des cartes empilées se déplacent ensemble, pour un seul coup.'] },
        { title: 'La pioche', items: ['Touchez la pioche pour retourner une carte sur la défausse.', 'Les trois dernières cartes tirées restent visibles. Seule celle du dessus se joue.', 'Quand la pioche est vide, touchez-la pour y remettre la défausse. Chaque fois, cela coûte un coup.'] },
        { title: 'Les coups', items: ['Chaque déplacement coûte un coup. Une erreur aussi : la carte revient à sa place et le coup est perdu.', 'Tous les niveaux peuvent être finis avec les coups donnés. S’ils viennent à manquer, « +5 coups » en donne d’autres, contre une vidéo ou des pièces.'] },
        { title: 'Annuler et indice', items: ['« Annuler » est gratuit, sans limite, et rend le coup joué. Il ne rend pas le coup perdu sur une erreur.', '« Indice » montre un coup possible, contre des pièces.'] },
      ],
    },
    en: {
      description: 'How to play Kategorik: placing categories, sorting cards, using the draw pile and counting your moves.',
      intro: 'Each card shows a word, a picture, or both. Find the hidden categories and put each card with its category before the moves run out.',
      sections: [
        { title: 'The cards', items: ['The category card shows an icon and a name. The others show a word, a picture, or both.'] },
        { title: 'Sorting the cards', items: ['First put a category card on an empty slot at the top.', 'Its cards then join it: tap the card, then its place, or drag it there.', 'Once all the cards are there, the category flies away and frees the slot.'] },
        { title: 'The columns', items: ['A card goes on a card of the same category. An empty column takes any card.', 'Stacked cards move together, for a single move.'] },
        { title: 'The draw pile', items: ['Tap the draw pile to turn a card over onto the discard pile.', 'The last three cards drawn stay in sight. Only the top one can be played.', 'When the draw pile is empty, tap it to put the discard pile back. Each time, it costs a move.'] },
        { title: 'Moves', items: ['Each move costs one. So does a mistake: the card goes back to its place and the move is lost.', 'Every level can be finished with the moves given. If they run out, “+5 moves” gives more, for a video or coins.'] },
        { title: 'Undo and hint', items: ['“Undo” is free, unlimited, and gives the move back. It does not give back a move lost to a mistake.', '“Hint” shows a possible move, for coins.'] },
      ],
    },
  },
  'wild-wings': {
    fr: {
      description: 'Comment jouer à Wild Wings : battre des ailes, éviter les obstacles et libérer les animaux en cage.',
      intro: 'Wild Wings se joue d’un doigt. Vos amis les animaux sont en cage, et vous les libérez en volant à travers 14 mondes.',
      sections: [
        { title: 'Voler', items: ['Touchez l’écran pour battre des ailes.', 'Passez entre les obstacles. La première erreur arrête la partie, sauf avec un bouclier ou la vie en plus gagnée avec les 3 défis du jour.'] },
        { title: 'Libérer vos compagnons', items: ['Foncez dans les cages. Les animaux libérés rejoignent la boutique, et vos pièces permettent ensuite de voler avec eux.'] },
        { title: 'Les mondes', items: ['Les 14 mondes se succèdent, de plus en plus longs, de la ferme à l’espace sans fin.', 'Chaque monde a son piège, comme les rafales, le blizzard ou la lave.'] },
        { title: 'Bonus et cadeaux', items: ['Ramassez des pièces et des bonus : ralenti, aimant à pièces, pièces x2 et bouclier.', 'La roue de la chance, les coffres et les défis du jour donnent des récompenses.'] },
        { title: 'Continuer après une défaite', items: ['Vous pouvez continuer en regardant une publicité, jusqu’à 5 fois par partie.'] },
      ],
    },
    en: {
      description: 'How to play Wild Wings: flap your wings, avoid the obstacles and free the caged animals.',
      intro: 'Wild Wings needs only one finger. Your animal friends are caged, and you set them free by flying through 14 worlds.',
      sections: [
        { title: 'Flying', items: ['Tap the screen to flap your wings.', 'Pass between the obstacles. The first mistake ends the run, unless you have a shield or the extra life earned with the 3 daily challenges.'] },
        { title: 'Freeing your friends', items: ['Fly into the cages. Freed animals join the shop, and your coins then let you fly with them.'] },
        { title: 'The worlds', items: ['The 14 worlds follow one another, longer and longer, from the farm to endless space.', 'Each world has its trap, such as gusts, a blizzard or lava.'] },
        { title: 'Bonuses and gifts', items: ['Pick up coins and bonuses: slow motion, coin magnet, double coins and shield.', 'The lucky wheel, the chests and the daily challenges give rewards.'] },
        { title: 'Continuing after a fall', items: ['You can carry on by watching an ad, up to 5 times per run.'] },
      ],
    },
  },
  yams: {
    fr: {
      description: 'Les règles du yams : les trois lancers, les cases à remplir, le bonus et les points de chaque combinaison.',
      intro: 'Voici les règles du yams français, avec 13 cases à remplir. Le jeu contient aussi les règles du Yatzy scandinave, à 15 cases, et des casse-têtes sans hasard.',
      sections: [
        { title: 'Le but', items: ['Remplissez les 13 cases de votre feuille, une par tour. Le meilleur total gagne.'] },
        { title: 'Un tour', items: ['Vous avez trois lancers au plus. Après chacun, touchez les dés à garder et relancez les autres.', 'Puis remplissez une case. Si rien ne va, barrez-en une : elle vaut zéro.'] },
        { title: 'Les cases As à Six', items: ['Le total des dés qui montrent ce chiffre : trois 4 dans la case Quatre valent 12 points.', 'Si ces six cases font 63 points ou plus, vous gagnez un bonus de 35 points.'] },
        { title: 'Les combinaisons', items: ['Brelan : au moins trois dés pareils, le total des cinq dés.', 'Carré : au moins quatre dés pareils, le total des cinq dés.', 'Full : trois dés pareils et deux autres pareils, 25 points. Cinq dés pareils ne font pas un full.', 'Petite suite : quatre dés qui se suivent, 30 points.', 'Grande suite : cinq dés qui se suivent, 40 points.', 'Yams : cinq dés pareils, 50 points. Chaque Yams de plus rapporte 100 points quand la case Yams vaut déjà 50.', 'Chance : le total des cinq dés, quels qu’ils soient.'] },
        { title: 'Les casse-têtes', items: ['Toutes les mains sont déjà lancées. Rangez chacune dans une case : le total à trouver est affiché dès le départ.', 'Le défi du jour est une grille de plus, la même pour tout le monde.'] },
      ],
    },
    en: {
      description: 'The rules of Yatzy: the three rolls, the boxes to fill in, the bonus and the points for each combination.',
      intro: 'These are the Scandinavian Yatzy rules, with 15 boxes to fill in. The game also has the French yams rules, with 13 boxes, and puzzles without the luck.',
      sections: [
        { title: 'The goal', items: ['Fill in the 15 boxes of your score sheet, one per turn. The highest total wins.'] },
        { title: 'A turn', items: ['You have up to three rolls. After each one, tap the dice to keep and reroll the others.', 'Then fill in a box. If nothing fits, cross one out: it scores zero.'] },
        { title: 'Ones to Sixes', items: ['The total of the dice showing that number: three 4s in the Fours box score 12 points.', 'If these six boxes add up to 63 points or more, you get a 50-point bonus.'] },
        { title: 'The combinations', items: ['One pair: two dice the same, the total of those two dice.', 'Two pairs: two different pairs, the total of those four dice.', '3 of a kind: three dice the same, the total of those three dice.', '4 of a kind: four dice the same, the total of those four dice.', 'Small straight: 1, 2, 3, 4 and 5, 15 points.', 'Large straight: 2, 3, 4, 5 and 6, 20 points.', 'Full house: three dice the same and two others the same, the total of the five dice. Five dice the same do not make a full house.', 'Chance: the total of the five dice, whatever they are.', 'Yatzy: five dice the same, 50 points.'] },
        { title: 'The puzzles', items: ['Every hand is already rolled. Put each one in a box: the total to find is shown from the start.', 'The daily challenge is one more puzzle, the same for everyone.'] },
      ],
    },
  },
};

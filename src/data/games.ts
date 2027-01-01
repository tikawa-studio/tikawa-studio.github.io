import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';

type T = Record<Lang, string>;
type TList = Record<Lang, string[]>;

export interface Shot {
  file: string;
  alt: T;
}

export interface Game {
  slug: string;
  /** The same in every language, except Yams, called Yatzy outside France. */
  name: T;
  storeTitle: T;
  /** Genre line above the name on the home page. */
  kicker: T;
  tagline: T;
  /** Two-sentence pitch for the home page. */
  pitch: T;
  /** Three key figures. */
  stats: { value: string; label: T }[];
  short: T;
  intro: Record<Lang, string[]>;
  sections: { title: T; items: TList }[];
  closing: T;
  whatsNew: T;
  highlights: TList;
  facts: {
    genre: T;
    players: T;
    modes: T;
    languages: T;
    rating: T;
    audience: T;
    platforms: T;
    offline: T;
    ads: T;
    iap: T;
    version: string;
  };
  status: T;
  storeUrls: { play: string | null; appStore: string | null };
  privacyUrl: string | null;
  dataSafety: T;
  orientation: 'portrait' | 'landscape';
  /** Screenshots in each language's folder (src/assets/games/<slug>/<lang>/) or shared folder. */
  shotsByLang: boolean;
  shots: Shot[];
}

// Every picture under src/assets/games, resolved by path.
const pictures = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/games/**/*.{png,jpg}',
  { eager: true },
);

export function picture(path: string): ImageMetadata {
  const found = pictures[`../assets/games/${path}`];
  if (!found) throw new Error(`Image introuvable : src/assets/games/${path}`);
  return found.default;
}

export const icon = (g: Game) => picture(`${g.slug}/icon.png`);
/** The store banner: the one of the language when there is one, else the shared one. */
export const feature = (g: Game, lang: Lang) =>
  pictures[`../assets/games/${g.slug}/${lang}/feature.png`]?.default ?? picture(`${g.slug}/feature.png`);
export const shot = (g: Game, s: Shot, lang: Lang) =>
  picture(g.shotsByLang ? `${g.slug}/${lang}/${s.file}` : `${g.slug}/${s.file}`);

export const games: Game[] = [
  {
    slug: 'takitik',
    name: { fr: 'Takitik', en: 'Takitik' },
    storeTitle: { fr: 'Takitik : pions et cartes', en: 'Takitik: Pawns & Cards' },
    kicker: { fr: 'Jeu de société en équipe', en: 'Team board game' },
    tagline: { fr: 'Pions et cartes en équipe', en: 'Pawns and cards in teams' },
    pitch: { fr: 'Le jeu de pions et de cartes des soirées en famille, sur votre téléphone. Jouez contre l’ordinateur, à plusieurs sur le même écran, ou chacun sur le sien par le Wi-Fi de la maison.', en: 'The pawns-and-cards game of family evenings, on your phone. Play against the computer, together on one screen, or each on your own phone over the home Wi-Fi.' },
    stats: [
      { value: '6', label: { fr: 'joueurs au plus', en: 'players at most' } },
      { value: '4', label: { fr: 'variantes de règles', en: 'rule variants' } },
      { value: '9', label: { fr: 'langues', en: 'languages' } },
    ],
    short: { fr: 'Pions et cartes en équipe, pour un soir tranquille ou un dimanche en famille.', en: 'Pawns and cards in teams, for a quiet evening or a Sunday with family.' },
    intro: {
      fr: [
        'Takitik est un jeu de pions et de cartes en équipe, de la famille des petits chevaux, comme le plateau en bois qu’on sort en famille ou entre amis. À quatre, vous jouez à deux contre deux : à votre tour, vous posez une carte et avancez un pion.',
        'Vous gagnez quand les huit pions de votre équipe sont rentrés. Votre partenaire vous aide, et vous l’aidez.',
        'Après des dizaines de parties en famille, j’ai voulu que mes beaux-parents puissent jouer sans attendre des invités. Ce sont mes premiers testeurs.',
      ],
      en: [
        'Takitik is a team game of pawns and cards, a cousin of the race-home board games, like the wooden board you get out with family or friends. With four players it is two against two: on your turn, you play a card and move a pawn.',
        'You win when your team’s eight pawns are home. Your partner helps you, and you help your partner.',
        'After dozens of games with the family, I wanted my in-laws to be able to play without waiting for guests. They are my first testers.',
      ],
    },
    sections: [
      {
        title: { fr: 'Confortable à jouer', en: 'Comfortable to play' },
        items: {
          fr: ['Gros caractères, gros boutons, cartes faciles à lire', 'Un guide pas à pas pendant la première partie', 'Thème clair ou thème sombre', 'Aucun compte à créer'],
          en: ['Large print, large buttons, cards that are easy to read', 'A step-by-step guide during your first game', 'Light or dark theme', 'No account to create'],
        },
      },
      {
        title: { fr: 'Les façons de jouer', en: 'Ways to play' },
        items: {
          fr: [
            "Contre l'ordinateur, en trois niveaux : facile, normal ou difficile",
            'À plusieurs sur un seul téléphone : on se le passe, les cartes restent cachées',
            'Sur le Wi-Fi de la maison, chacun sur son téléphone',
            'À 4 joueurs (2 équipes) ou à 6 joueurs (3 équipes)',
          ],
          en: [
            'Against the computer, at three levels: easy, normal or hard',
            'Several players on one phone: pass it around, the cards stay hidden',
            'Over the home Wi-Fi, each on their own phone',
            'With 4 players (2 teams) or 6 players (3 teams)',
          ],
        },
      },
      {
        title: { fr: 'Les règles de votre région', en: 'The rules of your region' },
        items: {
          fr: [
            'Règles françaises, suisses ou allemandes, et une variante qui se joue avec un jeu de cartes classique, avec ses options maison',
            "Les règles de votre pays sont choisies d'office et se changent d'un geste",
            'Les règles complètes sont dans le jeu',
          ],
          en: [
            'French, Swiss or German rules, and a variant played with a classic deck of cards, with its house options',
            'The rules of your country are picked for you and changed with one tap',
            'The full rules are in the game',
          ],
        },
      },
      {
        title: { fr: 'Et aussi', en: 'And also' },
        items: {
          fr: [
            'Missions du jour, succès et historique de vos parties',
            'Des pièces à gagner pour décorer le plateau, les pions et votre avatar',
            'Neuf langues : français, allemand, italien, anglais, espagnol, néerlandais, portugais, polonais et turc',
          ],
          en: [
            'Daily missions, achievements and the history of your games',
            'Coins to win to decorate the board, the pawns and your avatar',
            'Nine languages: English, French, German, Italian, Spanish, Dutch, Portuguese, Polish and Turkish',
          ],
        },
      },
    ],
    closing: { fr: 'Takitik est gratuit, avec de la publicité entre les parties. Un achat unique la retire. Le jeu n’a ni compte ni serveur : vos réglages et vos parties restent sur votre téléphone.', en: 'Takitik is free, with ads between games. A one-time purchase removes them. The game has no account and no server: your settings and your games stay on your phone.' },
    whatsNew: { fr: 'La première version : contre l’ordinateur, à plusieurs sur un téléphone ou sur le Wi-Fi, avec les règles françaises, suisses ou allemandes.', en: 'The first version: against the computer, several players on one phone or over Wi-Fi, with French, Swiss or German rules.' },
    highlights: { fr: ['2 à 3 équipes', 'Jusqu’à 6 joueurs', 'Wi-Fi de la maison'], en: ['2 or 3 teams', 'Up to 6 players', 'Home Wi-Fi play'] },
    facts: {
      genre: { fr: 'Jeu de société, pions et cartes', en: 'Board game, pawns and cards' },
      players: { fr: '1 à 6 (4 en 2 équipes, 6 en 3 équipes)', en: '1 to 6 (4 in 2 teams, 6 in 3 teams)' },
      modes: {
        fr: "Contre l'ordinateur, à plusieurs sur un téléphone, en réseau local",
        en: 'Against the computer, several players on one phone, local network',
      },
      languages: { fr: 'Français, allemand, italien, anglais, espagnol, néerlandais, portugais, polonais, turc', en: 'English, French, German, Italian, Spanish, Dutch, Portuguese, Polish, Turkish' },
      rating: { fr: 'Classification en cours', en: 'Rating pending' },
      audience: { fr: 'Adultes, en solo ou en famille', en: 'Adults, solo or with family' },
      platforms: { fr: 'Android, puis iPhone et iPad', en: 'Android, then iPhone and iPad' },
      offline: { fr: 'Oui, sans compte ni serveur', en: 'Yes, no account and no server' },
      ads: { fr: 'Oui, entre les parties', en: 'Yes, between games' },
      iap: { fr: 'Achat unique « Sans publicité », 3,99 €', en: 'One-time “No ads” purchase, €3.99' },
      version: '0.1.0',
    },
    status: { fr: 'En préparation pour Google Play', en: 'Getting ready for Google Play' },
    storeUrls: { play: null, appStore: null },
    privacyUrl: 'https://tikawa-studio.fr/legal/takitik/',
    dataSafety: {
      fr: "Le studio ne collecte aucune donnée : pas de compte, tout reste sur votre téléphone. Les publicités (Google AdMob) peuvent utiliser l'adresse IP et des informations sur l'appareil, et l'identifiant publicitaire seulement avec votre accord, à partir de 16 ans. En partie sur le Wi-Fi, votre prénom et votre avatar sont visibles des autres téléphones.",
      en: 'The studio collects no data: no account, everything stays on your phone. Ads (Google AdMob) may use the IP address and device information, and the advertising ID only with your consent, from age 16. In a Wi-Fi game, your first name and avatar are visible to the other phones.',
    },
    orientation: 'portrait',
    // The game's screens alone, without the store's posters around them (see README).
    shotsByLang: true,
    shots: [
      { file: '1_board.png', alt: { fr: 'Le plateau en bois avec les pions des quatre joueurs et les cartes en main', en: 'The wooden board with the four players’ pawns and the cards in hand' } },
      { file: '6_home.png', alt: { fr: 'L’accueil du jeu : nouvelle partie, tournoi, missions du jour, boutique, succès et aide', en: 'The game’s home screen: new game, tournament, daily missions, shop, achievements and help' } },
      { file: '3_rules.png', alt: { fr: 'Nouvelle partie : seul, à plusieurs ou en Wi-Fi, avec les règles françaises, suisses, allemandes ou une autre variante', en: 'New game: alone, together or over Wi-Fi, with French, Swiss, German or another variant' } },
      { file: '7_cup.png', alt: { fr: 'Le tournoi : huit équipes, des quarts de finale à la finale, et une seule coupe', en: 'The tournament: eight teams, from the quarter-finals to the final, and one cup' } },
      { file: '2_lobby.png', alt: { fr: 'Partie en réseau local : deux équipes de deux sur le Wi-Fi de la maison', en: 'Local network game: two teams of two over the home Wi-Fi' } },
      { file: '8_shop.png', alt: { fr: 'La boutique : des plateaux, des pions, des cartes et des avatars à choisir avec les pièces gagnées en jouant', en: 'The shop: boards, pawns, cards and avatars to choose with the coins earned by playing' } },
      { file: '4_tour.png', alt: { fr: 'Le guide de la première partie explique le plateau pas à pas', en: 'The first-game guide explains the board step by step' } },
      { file: '5_won.png', alt: { fr: 'Victoire de l’équipe, avec les chiffres de la partie, sous les confettis', en: 'The team wins, with the figures of the game, under the confetti' } },
    ],
  },
  {
    slug: 'kategorik',
    name: { fr: 'Kategorik', en: 'Kategorik' },
    storeTitle: { fr: 'Kategorik : le tour des mots', en: 'Kategorik: Around the Words' },
    kicker: { fr: 'Patience de mots et d’images', en: 'Word and picture solitaire' },
    tagline: { fr: 'Rangez les mots, trouvez les catégories', en: 'Sort the words, find the categories' },
    pitch: { fr: 'Des cartes avec des mots ou des images, et des catégories cachées à retrouver avant la fin des coups. Il n’y a pas de chrono, prenez votre temps.', en: 'Cards with words or pictures, and hidden categories to find before the moves run out. There is no timer, so take your time.' },
    stats: [
      { value: '300', label: { fr: 'niveaux', en: 'levels' } },
      { value: '400+', label: { fr: 'catégories', en: 'categories' } },
      { value: '12', label: { fr: 'langues', en: 'languages' } },
    ],
    short: { fr: 'Patience de mots et d’images à ranger par catégories, pour un moment détente.', en: 'A word and picture solitaire: sort the cards into categories and unwind.' },
    intro: {
      fr: [
        'Kategorik est une patience avec des mots et des images. À vous de trouver ce qui va ensemble : des fromages, des capitales, des choses rouges.',
        'Vous posez une carte catégorie en haut, puis vous lui apportez ses cartes avant la fin des coups. Une fois complète, elle s’envole et libère la place.',
        'J’ai développé Kategorik pour ma mamie, qui adore les jeux de cartes.',
      ],
      en: [
        'Kategorik is a solitaire with words and pictures. You work out what goes together: cheeses, capital cities, red things.',
        'You put a category card at the top, then bring it its cards before the moves run out. Once complete, it flies away and frees the slot.',
        'I made Kategorik for my gran, who loves card games.',
      ],
    },
    sections: [
      {
        title: { fr: 'À votre rythme', en: 'At your own pace' },
        items: {
          fr: ['Pas de chrono : prenez le temps de chercher', 'Gros caractères, et une « Grande taille » en trois colonnes de cartes plus grandes', '« Annuler » est gratuit et sans limite', 'Un indice quand vous coincez, payé avec les pièces gagnées en jouant'],
          en: ['No timer: take the time to think', 'Large print, and a “Large size” with three columns of bigger cards', '“Undo” is free and unlimited', 'A hint when you are stuck, paid with coins you earn by playing'],
        },
      },
      {
        title: { fr: 'Des mots et des images', en: 'Words and pictures' },
        items: {
          fr: ['Des cartes avec un mot, une image, ou les deux', 'Plus de 400 catégories, dont certaines écrites pour un seul pays', '300 niveaux dans les 12 langues, plus des voyages dans 19 pays, de 30 niveaux chacun', 'Chaque niveau peut se finir avec les coups donnés'],
          en: ['Cards with a word, a picture, or both', 'More than 400 categories, some of them written for a single country', '300 levels in the 12 languages, plus trips to 19 countries with 30 levels each', 'Every level can be finished with the moves given'],
        },
      },
      {
        title: { fr: 'Et aussi', en: 'And also' },
        items: {
          fr: [
            'Un défi du jour : le même niveau pour tout le monde, avec une grille de vos coups à partager',
            'Sept thèmes d’affichage',
            'Des missions du jour, des succès et des avatars',
            'Douze langues : français, allemand, italien, anglais, espagnol, néerlandais, portugais, polonais, turc, japonais, coréen et chinois',
          ],
          en: [
            'A daily challenge: the same level for everyone, with a grid of your moves to share',
            'Seven display themes',
            'Daily missions, achievements and avatars',
            'Twelve languages: English, French, German, Italian, Spanish, Dutch, Portuguese, Polish, Turkish, Japanese, Korean and Chinese',
          ],
        },
      },
    ],
    closing: { fr: 'Kategorik est gratuit. La publicité passe entre les niveaux, jamais au milieu, et un achat unique la retire (proposé à partir de 16 ans). Il n’y a ni compte ni serveur : vos réglages et vos parties restent sur votre téléphone.', en: 'Kategorik is free. Ads show between levels, never in the middle of one, and a one-time purchase removes them (offered from age 16). There is no account and no server: your settings and your games stay on your phone.' },
    whatsNew: { fr: 'Je prépare la sortie. Les 300 niveaux, le défi du jour et les douze langues sont déjà là.', en: 'I am getting the release ready. The 300 levels, the daily challenge and the twelve languages are already in.' },
    highlights: {
      fr: ['Sans chrono', 'Gros caractères', '12 langues'],
      en: ['No timer', 'Large print', '12 languages'],
    },
    facts: {
      genre: { fr: 'Jeu de cartes, patience', en: 'Card game, solitaire' },
      players: { fr: '1 joueur', en: 'Single player' },
      modes: { fr: 'Niveaux et défi du jour', en: 'Levels and daily challenge' },
      languages: { fr: 'Français, allemand, italien, anglais, espagnol, néerlandais, portugais, polonais, turc, japonais, coréen, chinois', en: 'English, French, German, Italian, Spanish, Dutch, Portuguese, Polish, Turkish, Japanese, Korean, Chinese' },
      rating: { fr: 'Classification en cours', en: 'Rating pending' },
      audience: { fr: 'Adultes, en solo ou en famille', en: 'Adults, solo or with family' },
      platforms: { fr: 'Android, iPhone et iPad', en: 'Android, iPhone and iPad' },
      offline: { fr: 'Oui, sans compte ni serveur', en: 'Yes, no account and no server' },
      ads: { fr: 'Oui, entre les niveaux', en: 'Yes, between levels' },
      iap: { fr: 'Achat unique « Sans publicité »', en: 'One-time “No ads” purchase' },
      version: '0.1.0',
    },
    status: { fr: 'En préparation', en: 'In the works' },
    storeUrls: { play: null, appStore: null },
    privacyUrl: 'https://tikawa-studio.fr/legal/kategorik/',
    dataSafety: {
      fr: 'Le studio ne collecte aucune donnée : pas de compte, tout reste sur votre téléphone. Au premier lancement, le jeu demande le mois et l’année de naissance et ne garde que la tranche d’âge. Les publicités (Google AdMob) peuvent utiliser l’adresse IP et des informations sur l’appareil, et l’identifiant publicitaire seulement avec votre accord, à partir de 16 ans.',
      en: 'The studio collects no data: no account, everything stays on your phone. At first launch, the game asks for your month and year of birth and keeps only the age range. Ads (Google AdMob) may use the IP address and device information, and the advertising ID only with your consent, from age 16.',
    },
    orientation: 'portrait',
    // Screens drawn by the game itself (see the README).
    shotsByLang: true,
    shots: [
      { file: '1_board.png', alt: { fr: 'Le plateau : des cartes avec des mots et des images, et en bas la pioche avec les trois dernières cartes tirées', en: 'The board: cards with words and pictures, and at the bottom the draw pile with the last three cards drawn' } },
      { file: '2_home.png', alt: { fr: 'L’accueil : le paysage du pays, le bouton Jouer et les missions du jour', en: 'The home screen: the country’s landscape, the Play button and the daily missions' } },
      { file: '3_trips.png', alt: { fr: 'Les voyages : un pays par carte, avec ses niveaux et ses timbres à gagner', en: 'The trips: one country per card, with its levels and stamps to earn' } },
      { file: '4_won.png', alt: { fr: 'Un niveau gagné : le paysage tamponné, trois étoiles, les coups joués et les pièces reçues', en: 'A level won: the postmarked landscape, three stars, the moves played and the coins earned' } },
      { file: '5_daily.png', alt: { fr: 'Le défi du jour réussi, avec la grille des coups à partager', en: 'The daily challenge completed, with the grid of moves to share' } },
      { file: '6_large.png', alt: { fr: 'La « Grande taille » : trois colonnes de grandes cartes', en: 'The “Large size”: three columns of big cards' } },
      { file: '7_rules.png', alt: { fr: 'Les règles du jeu, avec chaque sorte de carte dessinée', en: 'The rules of the game, with each kind of card drawn' } },
    ],
  },
  {
    slug: 'wild-wings',
    name: { fr: 'Wild Wings', en: 'Wild Wings' },
    storeTitle: { fr: 'Wild Wings : Sky Animals', en: 'Wild Wings: Sky Animals' },
    kicker: { fr: 'Arcade à un doigt', en: 'One-finger arcade' },
    tagline: { fr: 'Un doigt pour voler, des amis à libérer', en: 'One finger to fly, friends to free' },
    pitch: { fr: 'Vos amis les animaux sont en cage. Touchez l’écran pour voler, évitez les obstacles et foncez dans les cages, de la ferme jusqu’à l’espace.', en: 'Your animal friends are caged. Tap to fly, dodge the obstacles and crash into the cages, from the farm all the way to space.' },
    stats: [
      { value: '14', label: { fr: 'mondes', en: 'worlds' } },
      { value: '200+', label: { fr: 'compagnons', en: 'companions' } },
      { value: '1', label: { fr: 'doigt suffit', en: 'finger is enough' } },
    ],
    short: { fr: 'Un jeu d’arcade à un doigt pour libérer des animaux, à travers 14 mondes.', en: 'A one-finger arcade game where you free animals across 14 worlds.' },
    intro: {
      fr: [
        'Des animaux de la ferme et du monde entier ont été mis en cage. Vous volez à leur secours, monde après monde, jusqu’à l’espace.',
        'Un toucher fait battre les ailes. Passez entre les obstacles et foncez dans les cages. Les parties sont courtes, parfait pour une pause café.',
        'J’ai fait Wild Wings pour retrouver les premiers mini-jeux d’obstacles auxquels je jouais plus jeune.',
      ],
      en: [
        'Animals from the farm and from all over the world have been caged. You fly to their rescue, world after world, up to space.',
        'A tap flaps your wings. Pass between the obstacles and fly into the cages. Runs are short, just right for a coffee break.',
        'I made Wild Wings to get back to the first little obstacle games I played when I was younger.',
      ],
    },
    sections: [
      {
        title: { fr: 'Libérez vos compagnons', en: 'Free your friends' },
        items: {
          fr: [
            'Dans chaque monde, des animaux attendent derrière les barreaux : caisse en bois à la ferme, barreaux de glace dans la neige, bulle dans l’océan, rayons d’énergie dans l’espace',
            'Foncez dedans, la cage éclate et votre ami rejoint la boutique : avec vos pièces, vous pourrez ensuite voler avec lui',
          ],
          en: [
            'In every world, animals are waiting behind bars: a wooden crate on the farm, ice bars in the snow, a bubble in the ocean, energy beams in space',
            'Fly into it, the cage bursts and your friend joins your shop: with your coins, you can then fly with it',
          ],
        },
      },
      {
        title: { fr: '14 mondes, chacun avec son piège', en: '14 worlds, each with its own trap' },
        items: {
          fr: [
            'Ferme, forêt d’automne, rivière, neige, marais, jungle, forêt de champignons, savane, désert, plage, océan, ville, lave, et l’espace sans fin',
            'Rafales, cascades, blizzard qui ralentit, bulles du marais, champignons qui font rebondir, lave qui jaillit des portes',
            'Dans l’espace, les dangers de tous les mondes reviennent par surprise, encore plus forts',
          ],
          en: [
            'Farm, autumn forest, river, snow, swamp, jungle, mushroom forest, savanna, desert, beach, ocean, city, lava, and endless space',
            'Gusts, waterfalls, a blizzard that slows you down, swamp bubbles, bouncy mushrooms, lava bursting out of the gates',
            'In space, the dangers of every world come back by surprise, even stronger',
          ],
        },
      },
      {
        title: { fr: 'Plus de 200 compagnons', en: 'Over 200 companions' },
        items: {
          fr: [
            'Cochon, vache, mouton, puis ours, pingouin, crocodile, lion, dauphin, dragon, chat astronaute, tous dessinés en petits cubes',
            'Chaque animal a sa version en or à gagner, et chaque famille sa compétence (moins de vent, plus de pièces, aimant plus fort) qui progresse en volant',
            'Chapeaux et lunettes pour habiller vos compagnons',
          ],
          en: [
            'Pig, cow, sheep, then bear, penguin, crocodile, lion, dolphin, dragon, astro cat, all drawn in tiny cubes',
            'Every animal has a golden version to win, and every family has its skill (less wind, more coins, a stronger magnet) that ranks up as you fly',
            'Hats and glasses to dress up your companions',
          ],
        },
      },
      {
        title: { fr: 'La carte et les récompenses', en: 'The map and the rewards' },
        items: {
          fr: [
            'La carte des îles : voyez combien d’animaux vous avez libérés dans chaque monde et repartez de celui de votre choix',
            'Roue de la chance, coffres en bois, en argent et en or, défis du jour et de la semaine',
            'Diamants rares, ralenti, aimant à pièces, pièces x2 et bouclier pour aller plus loin',
            'Succès à débloquer, record à battre et score à partager avec vos amis',
          ],
          en: [
            'The island map: see how many animals you freed in each world and start again from the one you choose',
            'Lucky wheel, wooden, silver and golden chests, daily and weekly challenges',
            'Rare diamonds, slow motion, coin magnet, double coins and shield to go further',
            'Achievements to unlock, a record to beat and a score to share with your friends',
          ],
        },
      },
    ],
    closing: { fr: 'Wild Wings est gratuit, sans compte et hors ligne, en portrait, sur téléphone, tablette ou pliable. Les vidéos publicitaires servent à continuer une partie, doubler vos gains, repartir d’un monde déjà atteint, changer de mission ou essayer un animal. Un achat unique « Premium » (à partir de 16 ans) supprime toutes les publicités.', en: 'Wild Wings is free, with no account and offline play, in portrait, on phone, tablet or foldable. Ad videos let you continue a run, double your winnings, start from a world you already reached, swap a mission or try an animal. A one-time “Premium” purchase (ages 16 and over) removes all ads.' },
    whatsNew: { fr: 'La première version : 14 mondes, de la lave qui jaillit des portes, des surprises dans l’espace et plus de 200 animaux à libérer. Il y a aussi la roue de la chance, les coffres, les défis du jour et les diamants.', en: 'The first version: 14 worlds, lava bursting out of the gates, surprises in space and over 200 animals to free. There is also the lucky wheel, the chests, the daily challenges and the diamonds.' },
    highlights: {
      fr: ['14 mondes', '200 compagnons', 'Hors ligne'],
      en: ['14 worlds', '200 companions', 'Offline'],
    },
    facts: {
      genre: { fr: 'Arcade', en: 'Arcade' },
      players: { fr: '1 joueur', en: 'Single player' },
      modes: { fr: 'Parties courtes à un doigt, en portrait', en: 'Short one-finger runs, in portrait' },
      languages: { fr: 'Français, anglais', en: 'English, French' },
      rating: { fr: 'PEGI 3', en: 'PEGI 3' },
      audience: { fr: 'Tout public, enfants compris', en: 'All ages, children included' },
      platforms: { fr: 'Android (téléphone, tablette, pliable)', en: 'Android (phone, tablet, foldable)' },
      offline: { fr: 'Oui, sans compte', en: 'Yes, no account' },
      ads: { fr: 'Oui, surtout des vidéos facultatives contre des bonus', en: 'Yes, mostly optional videos for bonuses' },
      iap: { fr: 'Achat unique « Premium » sans publicité, 4,99 €', en: 'One-time ad-free “Premium” purchase, €4.99' },
      version: '0.1.0',
    },
    status: { fr: 'En test sur Google Play', en: 'In testing on Google Play' },
    storeUrls: { play: null, appStore: null },
    privacyUrl: 'https://tikawa-studio.fr/legal/wild-wings/',
    dataSafety: {
      fr: 'Le studio ne collecte aucune donnée et le jeu n’a pas de compte. Les publicités (Google AdMob) s’adaptent à la tranche d’âge indiquée au premier lancement. Les rappels facultatifs sont gérés par le téléphone.',
      en: 'The studio collects no data and the game has no account. Ads (Google AdMob) adapt to the age range given at first launch. Optional reminders are handled by the phone.',
    },
    orientation: 'portrait',
    shotsByLang: true,
    shots: [
      { file: '1_rescue.jpg', alt: { fr: 'Le cochon volant fonce dans une cage pour libérer un compagnon', en: 'The flying pig rushes into a cage to free a companion' } },
      { file: '2_worlds.jpg', alt: { fr: 'Aperçu des mondes, de la ferme à l’espace', en: 'Overview of the worlds, from the farm to space' } },
      { file: '3_list.jpg', alt: { fr: 'La boutique en liste : chaque compagnon avec son nom et son bouton Choisir', en: 'The shop as a list: each companion with its name and a Choose button' } },
      { file: '4_lava.jpg', alt: { fr: 'Le monde de lave et ses portes qui crachent du feu', en: 'The lava world and its fire-spitting gates' } },
      { file: '5_shop.jpg', alt: { fr: 'La boutique : l’album des compagnons en petits cubes', en: 'The shop: the album of cube-drawn companions' } },
      { file: '6_wheel.jpg', alt: { fr: 'La roue de la chance et ses cadeaux du jour', en: 'The lucky wheel and its daily gifts' } },
    ],
  },
  {
    slug: 'yams',
    name: { fr: 'Yams Tikawa', en: 'Yatzy Tikawa' },
    storeTitle: { fr: 'Yams Tikawa : jeu de dés', en: 'Yatzy Tikawa: Dice Game' },
    kicker: { fr: 'Jeu de dés et casse-têtes', en: 'Dice game and puzzles' },
    tagline: { fr: 'Le yams classique, et 300 casse-têtes sans hasard', en: 'Classic Yatzy, and 300 puzzles without the luck' },
    pitch: { fr: 'Le yams de toujours, contre l’ordinateur ou jusqu’à six sur un seul téléphone. Et quand vous voulez réfléchir, des casse-têtes où tous les dés sont déjà lancés.', en: 'The Yatzy you know, against the computer or with up to six people on one phone. And when you feel like thinking, puzzles where every die is already rolled.' },
    stats: [
      { value: '6', label: { fr: 'joueurs au plus', en: 'players at most' } },
      { value: '300', label: { fr: 'casse-têtes', en: 'puzzles' } },
      { value: '9', label: { fr: 'langues', en: 'languages' } },
    ],
    short: { fr: 'Le yams classique, seul ou en famille sur un seul téléphone, et 300 casse-têtes de dés sans hasard.', en: 'Classic Yatzy, alone or with family on one phone, and 300 dice puzzles without the luck.' },
    intro: {
      fr: [
        'Lancez les dés, gardez les bons et remplissez votre feuille. Vous jouez seul, contre un à trois ordinateurs, ou en famille en vous passant le téléphone.',
        'Dans les casse-têtes, toutes les mains sont déjà lancées. À vous de les ranger dans les bonnes cases pour trouver le meilleur total possible, affiché dès le départ. Cinq 5 iraient bien dans la case Yams, mais une autre main en a peut-être plus besoin.',
        'Dédé, un gros dé à bonnet, vous accompagne et répond à vos questions.',
      ],
      en: [
        'Roll the dice, keep the good ones and fill in your score sheet. Play alone, against one to three computer players, or with family by passing the phone around.',
        'In the puzzles, every hand is already rolled. Your job is to put each one in the right box and reach the highest total possible, shown from the start. Five 5s would look good in the Yatzy box, but another hand may need it more.',
        'Dédé, a big die in a woolly hat, keeps you company and answers your questions.',
      ],
    },
    sections: [
      {
        title: { fr: 'Le yams classique', en: 'Classic Yatzy' },
        items: {
          fr: ['Seul, contre 1 à 3 ordinateurs, ou de 2 à 6 personnes sur un seul téléphone', 'Trois niveaux pour l’ordinateur : facile, normal ou difficile', 'Les règles du yams français ou du Yatzy scandinave', 'Des dés honnêtes : aucun lancer n’est corrigé, et l’ordinateur ne connaît pas les suivants'],
          en: ['Alone, against 1 to 3 computer players, or 2 to 6 people on one phone', 'Three levels for the computer: easy, normal or hard', 'Scandinavian Yatzy rules or French yams rules', 'Honest dice: no roll is ever adjusted, and the computer does not know the next ones'],
        },
      },
      {
        title: { fr: 'Les casse-têtes', en: 'The puzzles' },
        items: {
          fr: ['300 grilles, des premières mains guidées aux plus difficiles', 'Pas de chrono, et « Annuler » est gratuit et sans limite', 'Un indice quand vous coincez'],
          en: ['300 puzzles, from guided first hands to the hardest ones', 'No timer, and “Undo” is free and unlimited', 'A hint when you are stuck'],
        },
      },
      {
        title: { fr: 'Le défi du jour', en: 'The daily challenge' },
        items: {
          fr: ['La même grille pour tout le monde, une par jour', 'Autant d’essais que vous voulez', 'Une image de votre résultat à partager, sans dévoiler la solution'],
          en: ['The same puzzle for everyone, one a day', 'As many tries as you like', 'A picture of your result to share, without giving the solution away'],
        },
      },
      {
        title: { fr: 'Et aussi', en: 'And also' },
        items: {
          fr: ['Des missions du jour, 30 succès et une boutique pour changer les dés et le décor', 'De gros boutons, un thème clair et un thème sombre', 'Neuf langues : français, allemand, italien, anglais, espagnol, néerlandais, portugais, polonais et turc'],
          en: ['Daily missions, 30 achievements and a shop to change the dice and the scenery', 'Big buttons, a light theme and a dark theme', 'Nine languages: English, French, German, Italian, Spanish, Dutch, Portuguese, Polish and Turkish'],
        },
      },
    ],
    closing: { fr: 'Yams Tikawa est gratuit. La publicité passe entre deux parties, jamais au milieu, et un achat unique la retire (proposé à partir de 16 ans). Il n’y a ni compte ni serveur : vos réglages et vos parties restent sur votre téléphone.', en: 'Yatzy Tikawa is free. Ads show between games, never in the middle of one, and a one-time purchase removes them (offered from age 16). There is no account and no server: your settings and your games stay on your phone.' },
    whatsNew: { fr: 'Je prépare la sortie. Le yams classique, les 300 casse-têtes et le défi du jour sont déjà là.', en: 'I am getting the release ready. Classic Yatzy, the 300 puzzles and the daily challenge are already in.' },
    highlights: {
      fr: ['Seul ou jusqu’à 6', '300 casse-têtes', 'Hors ligne'],
      en: ['Alone or up to 6', '300 puzzles', 'Offline'],
    },
    facts: {
      genre: { fr: 'Jeu de dés, casse-tête', en: 'Dice game, puzzle' },
      players: { fr: '1 à 6 (sur un seul téléphone)', en: '1 to 6 (on one phone)' },
      modes: { fr: 'Yams classique, casse-têtes et défi du jour', en: 'Classic Yatzy, puzzles and daily challenge' },
      languages: { fr: 'Français, allemand, italien, anglais, espagnol, néerlandais, portugais, polonais, turc', en: 'English, French, German, Italian, Spanish, Dutch, Portuguese, Polish, Turkish' },
      rating: { fr: 'Classification en cours', en: 'Rating pending' },
      audience: { fr: 'Adultes, en solo ou en famille', en: 'Adults, solo or with family' },
      platforms: { fr: 'Android, iPhone et iPad', en: 'Android, iPhone and iPad' },
      offline: { fr: 'Oui, sans compte ni serveur', en: 'Yes, no account and no server' },
      ads: { fr: 'Oui, entre les parties', en: 'Yes, between games' },
      iap: { fr: 'Achat unique « Sans publicité »', en: 'One-time “No ads” purchase' },
      version: '0.1.0',
    },
    status: { fr: 'En préparation', en: 'In the works' },
    storeUrls: { play: null, appStore: null },
    // To fill in once tikawa-studio.fr/legal/yams/ is online.
    privacyUrl: null,
    dataSafety: {
      fr: 'Le studio ne collecte aucune donnée : pas de compte, tout reste sur votre téléphone. Au premier lancement, le jeu demande le mois et l’année de naissance et ne garde que la tranche d’âge. Les publicités (Google AdMob) peuvent utiliser l’adresse IP et des informations sur l’appareil, et l’identifiant publicitaire seulement avec votre accord, à partir de 16 ans.',
      en: 'The studio collects no data: no account, everything stays on your phone. At first launch, the game asks for your month and year of birth and keeps only the age range. Ads (Google AdMob) may use the IP address and device information, and the advertising ID only with your consent, from age 16.',
    },
    orientation: 'portrait',
    // Screens drawn by the game itself (see the README).
    shotsByLang: true,
    shots: [
      { file: '1_board.png', alt: { fr: 'Une partie de yams classique : la feuille de score, trois 5 gardés et deux dés à relancer', en: 'A game of classic Yatzy: the score sheet, three 5s kept and two dice to reroll' } },
      { file: '2_home.png', alt: { fr: 'L’accueil : Dédé le dé sur ses collines et le bouton Jouer', en: 'The home screen: Dédé the die on his hills and the Play button' } },
      { file: '3_puzzle.png', alt: { fr: 'Un casse-tête : sept mains déjà lancées à ranger pour trouver 154 points', en: 'A puzzle: seven hands already rolled, to place for a total of 154 points' } },
      { file: '4_daily.png', alt: { fr: 'Le défi du jour réussi au troisième essai, avec l’image à partager et le calendrier', en: 'The daily challenge solved on the third try, with the picture to share and the calendar' } },
      { file: '5_perfect.png', alt: { fr: 'Un casse-tête parfait : trois étoiles et Dédé qui saute de joie', en: 'A perfect puzzle: three stars and Dédé jumping for joy' } },
      { file: '6_shop.png', alt: { fr: 'La boutique : des dés, des cases, des décors, des confettis et des avatars', en: 'The shop: dice, boxes, scenery, confetti and avatars' } },
    ],
  },
  {
    slug: 'fish-and-chill',
    name: { fr: 'Fish & Chill', en: 'Fish & Chill' },
    storeTitle: { fr: 'Fish & Chill : pêche détente', en: 'Fish & Chill: Cozy Fishing' },
    kicker: { fr: 'Pêche détente en pixel art', en: 'Cozy pixel-art fishing' },
    tagline: { fr: 'Posez la hache, prenez la canne', en: 'Put down the axe, pick up the rod' },
    pitch: { fr: 'Un bûcheron range sa hache et hérite de la canne d’Odette. Il vous reste à pêcher, sur dix lieux qui changent du matin à la nuit, et à découvrir l’Esprit du lac.', en: 'A lumberjack puts down the axe and inherits Odette’s rod. All that is left is to fish, in ten places that change from dawn to night, and to find the Spirit of the Lake.' },
    stats: [
      { value: '10', label: { fr: 'lieux de pêche', en: 'fishing spots' } },
      { value: '102', label: { fr: 'espèces', en: 'species' } },
      { value: '10', label: { fr: 'gardiens', en: 'keepers' } },
    ],
    short: { fr: 'Un jeu de pêche tranquille en pixel art, avec dix lieux et 102 espèces.', en: 'A quiet pixel-art fishing game, with ten places and 102 species.' },
    intro: {
      fr: [
        'Votre bûcheron en a fini avec les arbres. Odette, la plus grande pêcheuse de la vallée, vous a laissé sa cabane, sa canne en bambou et son carnet. Il y a dix lieux, dix gardiens à rencontrer et une légende, l’Esprit du lac.',
        'Maintenez pour viser, relâchez pour lancer. Quand ça mord, ferrez, puis moulinez sans casser la ligne. Rien ne presse.',
        'J’aime le côté détente des jeux de pêche, et je voulais avoir le mien.',
      ],
      en: [
        'Your lumberjack is done with trees. Odette, the greatest angler in the valley, has left you her cabin, her bamboo rod and her notebook. There are ten places, ten keepers to meet and a legend, the Spirit of the Lake.',
        'Hold to aim, release to cast. When it bites, strike, then reel in without snapping the line. There is no hurry.',
        'I love how relaxing fishing games are, and I wanted one of my own.',
      ],
    },
    sections: [
      {
        title: { fr: '10 lieux de pêche', en: '10 fishing places' },
        items: {
          fr: [
            'La ferme, la forêt d’automne, le marais, le lac alpin, la jungle, la vallée des cerisiers, le lac du volcan, l’océan, l’oasis et la banquise',
            'Chaque lieu change du matin à la nuit, avec sa musique et ses bruits de nature',
            'Des bateaux, une montgolfière ou une baleine passent au loin, et des visiteurs viennent vous saluer sur le ponton',
          ],
          en: [
            'The farm, the autumn forest, the swamp, the alpine lake, the jungle, the cherry blossom valley, the volcano lake, the ocean, the oasis and the ice floe',
            'Each place changes from morning to night, with its own music and nature sounds',
            'Boats, a hot-air balloon or a whale pass in the distance, and visitors come to say hello on the jetty',
          ],
        },
      },
      {
        title: { fr: '102 espèces à découvrir', en: '102 species to discover' },
        items: {
          fr: [
            'Gardons, koïs, truites, piranhas, espadons, mais aussi dauphins, tortues, manchots, morses, crocodiles, requins et même une baleine',
            'Les plus gros demandent une meilleure canne, un fil plus solide et le bon appât',
          ],
          en: [
            'Roach, koi, trout, piranhas, swordfish, but also dolphins, turtles, penguins, walruses, crocodiles, sharks and even a whale',
            'The biggest ones need a better rod, a stronger line and the right bait',
          ],
        },
      },
      {
        title: { fr: 'Météo et événements', en: 'Weather and events' },
        items: {
          fr: [
            'Pluie, orage, vent, brume, neige, pleine lune, étoiles filantes, arcs-en-ciel et frénésies',
            'Certaines créatures ne se montrent que dans ces moments-là',
          ],
          en: [
            'Rain, storms, wind, mist, snow, full moon, shooting stars, rainbows and feeding frenzies',
            'Some creatures only show up at those moments',
          ],
        },
      },
      {
        title: { fr: 'Personnages, boutique et carnet', en: 'Characters, shop and notebook' },
        items: {
          fr: [
            'Dix bûcherons et bûcheronnes au choix : classique, trappeur, vieux loup, costaud ou nordique',
            'Cannes, fils, appâts, bouchons et compagnons (chat ou chien)',
            'Remplissez votre carnet et battez vos records',
          ],
          en: [
            'Ten lumberjacks to choose from: classic, trapper, old wolf, strongman or nordic',
            'Rods, lines, baits, floats and companions (cat or dog)',
            'Fill your notebook and beat your records',
          ],
        },
      },
    ],
    closing: { fr: 'Le jeu est gratuit et ne demande pas de connexion. Il contient de la publicité, dont des vidéos facultatives pour des bonus.', en: 'The game is free and needs no connection. It contains ads, including optional videos for bonuses.' },
    whatsNew: { fr: 'Les dix lieux, les 102 espèces et l’histoire d’Odette sont déjà là. La sortie viendra plus tard.', en: 'The ten places, the 102 species and Odette’s story are already in. The release will come later.' },
    highlights: {
      fr: ['10 lieux', '102 espèces', 'Pêche détente'],
      en: ['10 places', '102 species', 'Cozy fishing'],
    },
    facts: {
      genre: { fr: 'Occasionnel, pêche', en: 'Casual, fishing' },
      players: { fr: '1 joueur', en: 'Single player' },
      modes: { fr: 'Histoire et pêche libre, en paysage', en: 'Story and free fishing, in landscape' },
      languages: { fr: 'Français', en: 'French' },
      rating: { fr: 'Classification en cours', en: 'Rating pending' },
      audience: { fr: '13 ans et plus', en: 'Ages 13 and up' },
      platforms: { fr: 'Android, iPhone et iPad', en: 'Android, iPhone and iPad' },
      offline: { fr: 'Oui, sans connexion obligatoire', en: 'Yes, no connection required' },
      ads: { fr: 'Oui, dont des vidéos facultatives', en: 'Yes, including optional videos' },
      iap: { fr: 'Aucun', en: 'None' },
      version: '0.8.2',
    },
    status: { fr: 'Plus tard', en: 'Later' },
    storeUrls: { play: null, appStore: null },
    privacyUrl: null,
    dataSafety: {
      fr: 'Pas de compte obligatoire. Les publicités passent par Google AdMob. La politique de confidentialité détaillée sera publiée avec le jeu.',
      en: 'No account required. Ads are served by Google AdMob. The detailed privacy policy will be published with the game.',
    },
    orientation: 'landscape',
    shotsByLang: false,
    shots: [
      { file: '01_02_idle.png', alt: { fr: 'Le bûcheron pêche au bout du ponton, au calme', en: 'The lumberjack fishing at the end of the jetty, in the quiet' } },
      { file: '03_07_prise.png', alt: { fr: 'Une belle prise sortie de l’eau', en: 'A fine catch pulled out of the water' } },
      { file: '04_09_carte.png', alt: { fr: 'La carte des dix lieux de pêche', en: 'The map of the ten fishing places' } },
      { file: '06_18_banquise_nuit.png', alt: { fr: 'La banquise de nuit, sous les étoiles', en: 'The ice floe at night, under the stars' } },
      { file: '07_19_ocean_baleine.png', alt: { fr: 'L’océan avec une baleine au loin', en: 'The ocean with a whale in the distance' } },
      { file: '08_21_cerisiers_matin.png', alt: { fr: 'La vallée des cerisiers au petit matin', en: 'The cherry blossom valley in the early morning' } },
    ],
  },
];

export const findGame = (slug: string) => games.find((g) => g.slug === slug);

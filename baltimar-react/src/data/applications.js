/*
  Merged from:
    - appModalData in vanilla main.js
    - appData in vanilla application.js
  Previously duplicated — now one single source of truth.

  Bug fix: conserveries image was 'Conserveries_Article.jpg' (missing file).
  Correct file is 'Conserverie.jpg'.
*/

const applications = {
  boulangerie: {
    img: '/images/bakery.jpg',
    title: 'Boulangerie',
    appName: 'Boulangerie',
    points: [
      'Excellente plasticité et feuilletage.',
      'Manipulation et aération de la pâte améliorées.',
      'Profil de fusion stable pour des textures feuilletées.',
      'Grande stabilité lors de la cuisson.',
    ],
  },
  confiserie: {
    img: '/images/Confiserie_Biscuiterie.jpg',
    title: 'Confiserie / Biscuiterie',
    appName: 'Confiserie / Biscuiterie',
    points: [
      'Texture lisse et comportement de fusion contrôlé.',
      'Maintien de la brillance et résistance au blanchiment pour les enrobages chocolatés.',
      'Solutions économiques de remplacement du beurre de cacao.',
      'Meilleure tartinabilité pour les crèmes et fourrages.',
    ],
  },
  laitier: {
    img: '/images/Alternatives_Laitieres.png',
    title: 'Alternatives Laitières',
    appName: 'Alternatives Laitières',
    points: [
      'Texture crémeuse avec une fusion contrôlée.',
      'Fonctionnalité lipidique constante malgré les variations de température.',
      'Optimisation des coûts par rapport aux graisses laitières traditionnelles.',
    ],
  },
  friture: {
    img: '/images/Friture.jpg',
    title: 'Friture',
    appName: 'Friture',
    points: [
      'Haute stabilité oxydative.',
      "Durée de vie prolongée en friture et réduction de l'absorption d'huile.",
      'Texture plus croustillante pour les produits frits.',
      'Goût neutre et arôme propre.',
    ],
  },
  conserveries: {
    img: '/images/Conserverie.jpg',
    title: 'Conserveries',
    appName: 'Conserveries',
    points: [
      "Protection naturelle contre l'oxygène.",
      "Améliore l'intensité du goût.",
      'Donne une texture plus riche et onctueuse en bouche.',
    ],
  },
  nonalimentaire: {
    img: '/images/application_non_alimentaire.png',
    title: 'Applications Non Alimentaires',
    appName: 'Applications Non Alimentaires',
    points: [
      'Bases cosmétiques.',
      'Fabrication de savon.',
      'Lubrifiants industriels.',
      'Production de bougies.',
      'Alimentation animale.',
    ],
  },
}

export default applications

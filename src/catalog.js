export const messenger = 'https://m.me/edison.ismajli.5';

export const products = [
  {
    id: 'rrjeti-elektrik',
    type: 'elektrike',
    title: 'Rrjeti elektrik',
    description: 'Vendosja e kabllove, tubave mbrojtës dhe kutive të instalimit për rrjetin elektrik të objektit.',
    photos: [
      { file: 'rrjeti-2.jpg', alt: 'Kuti të bardha të instalimit me tuba mbrojtës në mur' },
      { file: 'rrjeti-1.jpg', alt: 'Edi gjatë vendosjes së instalimeve elektrike' },
      { file: 'rrjeti-3.jpg', alt: 'Kabllot elektrike të nxjerra nga tubi mbrojtës' },
      { file: 'rrjeti-4.jpg', alt: 'Kuti lidhëse e montuar në mur' },
    ],
  },
  {
    id: 'panelet-elektrike',
    type: 'elektrike',
    title: 'Panelet elektrike',
    description: 'Panele shpërndarëse dhe ndërprerës për menaxhimin e qarqeve elektrike të objektit.',
    photos: [
      { file: 'paneli-1.jpg', alt: 'Panel shpërndarës me ndërprerës dhe kabllo të lidhura' },
    ],
  },
  {
    id: 'ngrohja-e-ujit',
    type: 'sanitare',
    title: 'Ngrohja e ujit',
    description: 'Pajisje për ngrohjen e ujit dhe lidhjet e nevojshme për montimin e tyre.',
    photos: [
      { file: 'bojler-1.jpg', alt: 'Pajisje për ngrohjen e ujit me lidhjet e montuara' },
    ],
  },
  {
    id: 'pajisjet-e-banjes',
    type: 'sanitare',
    title: 'Pajisjet e banjës',
    description: 'Shembuj të sanitarisë së bardhë, duke përfshirë lavamanë dhe tualete qeramike.',
    illustrative: true,
    photos: [
      { file: 'lavaman.webp', alt: 'Lavaman i bardhë qeramik mbi dollap banje' },
      { file: 'tualet.webp', alt: 'Tualet i bardhë qeramik i montuar në mur' },
    ],
  },
];

export const categories = {
  elektrike: 'Elektrike',
  sanitare: 'Sanitare',
};

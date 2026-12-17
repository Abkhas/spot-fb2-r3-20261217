// The archive's twelve named shelves, each with its star rating and its corner
// of the kiln wall. The last one is locked until enough plates are cleared.
export const SETS = [
  { name: 'The Bisque Landing', stars: 1 },
  { name: 'Copper Red Hollow', stars: 2 },
  { name: 'The Celadon Stair', stars: 2 },
  { name: 'Ash Drift Gallery', stars: 3 },
  { name: 'The Tenmoku Cellar', stars: 3 },
  { name: 'Jun Dapple Walk', stars: 3 },
  { name: 'The Crackle Vault', stars: 4 },
  { name: 'Salt Glaze Terrace', stars: 4 },
  { name: 'Hare Fur Reach', stars: 4 },
  { name: 'The Oxblood Deep', stars: 5 },
  { name: 'Kiln Mouth Row', stars: 5 },
  { name: 'The White Heat', stars: 5, locked: 'clear 40 plates to open' },
];

// Stat modifiers shared by the battle calculators and Pokémon registration.
(function () {
  const items = new Map([
    ['hachimaki', 'atk'], ['こだわりハチマキ', 'atk'],
    ['megane', 'spa'], ['こだわりメガネ', 'spa'],
    ['assaultvest', 'spd'], ['とつげきチョッキ', 'spd']
  ]);

  function statKey(item) {
    const name = String(item || '').normalize('NFKC').trim().split(/[\s(×]/, 1)[0];
    return items.get(name) || '';
  }

  function multiplier(item, stat) {
    return stat && stat === statKey(item) ? 1.5 : 1;
  }

  globalThis.HeldItemStats = Object.freeze({statKey, multiplier});
})();

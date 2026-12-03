const DamageStatus = (() => {
  const options = [['', 'なし'], ['poison', 'どく'], ['toxic', 'もうどく'], ['burn', 'やけど'], ['para', 'まひ']];

  function normalize(status){
    return options.find(([value, label]) => status === value || status === label)?.[0] || '';
  }

  function optionsHtml(selected){
    return options.map(([value, label]) =>
      `<option value="${value}"${value === selected ? ' selected' : ''}>${label}</option>`
    ).join('');
  }

  function toxicBoost(ability, category, status, champions){
    if(ability !== 'どくぼうそう' || category !== '物理') return 1;
    const condition = normalize(status);
    return condition === 'poison' || condition === 'toxic' ? (champions ? 2 : 1.5) : 1;
  }

  function facade(moveName, status){
    return moveName === 'からげんき' && normalize(status) ? 2 : 1;
  }

  function burnPenalty(category, moveName, status){
    return category === '物理' && moveName !== 'からげんき' && normalize(status) === 'burn' ? 0.5 : 1;
  }

  const knockOffProtectedKeywords = ['ナイト','メモリ','ドライブ','プレート','おめん'];
  const knockOffProtectedItems = new Set(['くちたけん','くちたたて','だいしらたま','こんごうだま','はっきんだま','こころのしずく']);

  function isRemovableItem(item){
    const name = String(item || '').normalize('NFKC').replace(/\s+/g,'');
    return !!name && !knockOffProtectedItems.has(name) && !knockOffProtectedKeywords.some(keyword => name.includes(keyword));
  }

  function roundPower(power, multiplier, toxicBoostMultiplier){
    if(toxicBoostMultiplier === 1) return Math.floor(power * multiplier);
    // Chain the power modifier at 4096 precision, then round exact halves down.
    const chained = Math.round(Math.round(multiplier * 4096) * toxicBoostMultiplier);
    return Math.ceil(power * chained / 4096 - 0.5);
  }

  return {normalize, optionsHtml, toxicBoost, facade, burnPenalty, isRemovableItem, roundPower};
})();

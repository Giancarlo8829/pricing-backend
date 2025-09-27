exports.analyze = (data, params) => {
  const comparables = params.comparables || [];
  const duties = params.duties || {};

  const results = data.map(tx => {
    const grossProfit = tx.value - tx.cost;
    const marginPct = tx.value ? (grossProfit/tx.value)*100 : 0;
    const median = comparables.length ? comparables[Math.floor(comparables.length/2)] : null;
    const armLower = median ? median.lower : (params.defaultArmLower||2);
    const armUpper = median ? median.upper : (params.defaultArmUpper||20);
    const withinArm = marginPct >= armLower && marginPct <= armUpper;
    const importDuty = (duties[tx.buyerCountry] || 0) * tx.value / 100;

    return {...tx, grossProfit, marginPct, withinArm, importDuty};
  });

  const summary = {
    totalValue: data.reduce((s,x)=>s+(x.value||0),0),
    totalProfit: data.reduce((s,x)=>s+(x.value - x.cost||0),0),
    outsideArmCount: results.filter(r=>!r.withinArm).length
  }

  return {results, summary};
}

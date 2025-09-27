exports.calculate = (method, inputs) => {
  switch(method) {
    case 'cost_plus': {
      const price = inputs.cost * (1 + (inputs.markupPercent/100));
      const margin = price - inputs.cost;
      return {price, margin, marginPct: (margin/price)*100};
    }
    case 'markup': {
      const price = inputs.cost + (inputs.cost * (inputs.markupPercent/100));
      const margin = price - inputs.cost;
      return {price, margin, marginPct: (margin/price)*100};
    }
    case 'value_based': {
      const floor = inputs.cost * (1 + (inputs.minMarginPct||0)/100);
      const price = Math.max(floor, inputs.perceivedValue * (1 - (inputs.elasticity||0)*0.1));
      const margin = price - inputs.cost;
      return {price, margin, marginPct: (margin/price)*100};
    }
    default:
      throw new Error('Unknown method');
  }
}

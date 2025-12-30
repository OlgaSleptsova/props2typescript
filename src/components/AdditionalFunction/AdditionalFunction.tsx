


export function lengthTitel(titel:string){
  const titelLen:number=titel?.length;
  if (titelLen > 50) {
    return titel.slice(0,50) + '...';} 
  return titel; 
}

export function currencySelection(currency:string){
  switch (currency) {
    case "USD":
      return "$";
    case "EUR":
      return "€";
    default:
      return currency;
  }
}

export  function restGoods(quantity:number){
  if(quantity < 10){
    return "level-low";
  } else if(quantity < 20) {
    return "level-medium";
  } else if(quantity > 20) {
    return "level-high";
  }}

 

import "./main.css";


import {lengthTitel,currencySelection,restGoods} from "../AdditionalFunction/AdditionalFunction";

  type Item={
    listing_id:number
    url:string
    MainImage:ItemMainImage
    title:string
    currency_code:string
    price:string
    quantity:number

}

type ItemMainImage={
    url_570xN:string
}

interface MyComponentProps {
  items:any[]; 
}
function Listing({items}:MyComponentProps){
 
 
  const arr = items.map(({listing_id, url, MainImage, title, currency_code, price, quantity}:Item) => (
    
        <div className="item" key={listing_id}>
          <div className="item-image">
            <a href={url}>
              <img alt={title} src={MainImage?.url_570xN}/>
            </a>
          </div>
          <div className="item-details">
            <p className="item-title">{lengthTitel(title)}</p>
            <p className="item-price">{currencySelection(currency_code)} {price}</p>
            <p className={`item-quantity ${restGoods(quantity)}`}>{quantity} left</p>
          </div>
        </div>
      )
      

  );

  return <div className="item-list">{arr}</div>;
 
}



export default Listing;

// Shared function that displays different types of products card depending on where it is displayed. 
export function createProductCard(product, type = 'default', productPath = '.') {
  const productCard = document.createElement('article');
  productCard.classList.add('product-card', `product-card--${type}`);

  const img = document.createElement('img');
  img.src = product.image.url;
  img.alt = product.image.alt || product.title;

  const infoContainer = document.createElement('div');
  infoContainer.classList.add('info-container');

    const title = document.createElement(type === 'detail' ? 'h1' : 'h3');
    title.textContent = product.title;

    const description = document.createElement('p');
    description.textContent = product.description;

    const priceInfo = document.createElement('div');
    priceInfo.classList.add('price-info');

      const price = document.createElement('p');
      price.textContent = `${product.price} kr.`;

      const discountedPrice = document.createElement('p');
      discountedPrice.classList.add('discounted-price')
      discountedPrice.textContent = `${product.discountedPrice} kr.`;

    const ratingInfo = document.createElement('div');
    ratingInfo.classList.add('rating-info');

      const rating = document.createElement('span');
      rating.textContent = product.rating;

      const ratingStar = document.createElement('span');
      ratingStar.classList.add('rating-star')
      ratingStar.innerHTML =`<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 0L10.472 5.26604L16 6.11567L12 10.2124L12.944 16L8 13.266L3.056 16L4 10.2124L0 6.11567L5.528 5.26604L8 0Z" fill="#B1A094"/>
      </svg>
      `
      

  const onSale = product.discountedPrice < product.price;

  if (onSale) {
    price.classList.add('on-sale');
    priceInfo.append(price, discountedPrice);
  } else {
    priceInfo.appendChild(price);
  }

  ratingInfo.append(rating, ratingStar)

  if (type === 'detail' || type === 'default') {
  infoContainer.appendChild(ratingInfo);
  }

  infoContainer.append(title, priceInfo);

// Detailed card for product detail page
  if (type === 'detail') {
    //Container for price and rating
    const tagsContainer = document.createElement('div');
    tagsContainer.classList.add('tags-container');

    product.tags.forEach((tag)=>{
      const tags = document.createElement('span');
      tags.textContent = tag;
      tagsContainer.appendChild(tags)
    })

    const ratingPriceDetails = document.createElement('div');
    ratingPriceDetails.classList.add('rating-price-details')

        const priceContainer = document.createElement('div');
        priceContainer.classList.add('price-container');

            const priceTitle = document.createElement('p');
            priceTitle.textContent = 'Price';
            priceTitle.classList.add('price-title');

        const ratingContainer = document.createElement('div');
        ratingContainer.classList.add('rating-container');

            const ratingTitle = document.createElement('p');
            ratingTitle.textContent = 'Rating';
            ratingTitle.classList.add('rating-title');
        
    priceContainer.append(priceTitle, priceInfo);
    ratingContainer.append(ratingTitle, ratingInfo);

    ratingPriceDetails.append(priceContainer, ratingContainer)

    infoContainer.append(ratingPriceDetails, description, tagsContainer);
  }

// Product card for shopping cart 
  if(type === 'cart'){
    const link = document.createElement('a');
    link.href = `${productPath}/product/index.html?id=${product.id}`;
    link.classList.add('product-link-cart');
    link.setAttribute('aria-label', `View product: ${product.title}`);

    const quantityWrapper = document.createElement('div');
    quantityWrapper.classList.add('quantity-wrapper');

    const quantityArrows = document.createElement('div');
    quantityArrows.classList.add('quantity-arrows');

    const addQuantity = document.createElement('button');
    addQuantity.type = 'button';
    addQuantity.innerHTML = `<svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.24506 5.6205L3.85114 8.01441L3.12256 7.28583L6.24506 4.16333L9.36756 7.28583L8.63897 8.01441L6.24506 5.6205Z" fill="#1D1B20"/>
    </svg>`;
    addQuantity.classList.add('add-quantity');
    addQuantity.setAttribute('aria-label', 'Increase quantity');

    const removeQuantity = document.createElement('button');
    removeQuantity.type = 'button';
    removeQuantity.innerHTML = `<svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.24518 6.8695L8.63909 4.47558L9.36768 5.20417L6.24518 8.32667L3.12268 5.20417L3.85126 4.47558L6.24518 6.8695Z" fill="#1D1B20"/>
    </svg>`;
    removeQuantity.classList.add('remove-quantity');
    removeQuantity.setAttribute('aria-label', 'Decrease quantity');

    const quantity = document.createElement('span');
    quantity.classList.add('quantity');
    quantity.textContent = product.quantity;

    quantityArrows.append(addQuantity, removeQuantity);
    quantityWrapper.append(quantity, quantityArrows);

    link.appendChild(img);
    infoContainer.appendChild(quantityWrapper);

    productCard.append(link, infoContainer);

    return productCard;
  }

  // Product card for checkout
  if( type === 'checkout'){
    const quantity = document.createElement('span');
    quantity.classList.add('quantity');
    quantity.textContent = product.quantity;

    infoContainer.appendChild(quantity);
  } 

  productCard.append(img, infoContainer);

  // Default clickable product card
  if (type === 'default') {
    const link = document.createElement('a');
    link.href = `${productPath}/product/index.html?id=${product.id}`;
    link.classList.add('product-link');
    link.setAttribute('aria-label', `View product: ${product.title}`);

    link.appendChild(productCard);

    return link;
  }
  
  return productCard;
}

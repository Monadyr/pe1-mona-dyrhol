
// Shared function that displays different types of products card depending on where it is displayed. 
export function createProductCard(product, type = 'default') {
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
  infoContainer.append(title, ratingInfo, priceInfo);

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

// Product card for cart state


  productCard.append(img, infoContainer);

  // Default clickable product card
  if (type === 'default') {
    const link = document.createElement('a');
    link.href = `/product/index.html?id=${product.id}`;
    link.classList.add('product-link');

    link.appendChild(productCard);

    return link;
  }
  
  return productCard;
}

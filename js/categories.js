import { createProductCard } from "./products-card.js";

const categorySection = document.querySelector('.category-section');
const categoryHeading = document.querySelector('.category-heading');

// Using tags from the API to create different categories
const categories = [
    {title: 'Electronics', 'tags': ['electronics', 'watch', 'audio', 'storage', 'headphones']},
    {title: 'Watches', 'tags': ['watch']},
    {title:'Beauty', 'tags': ['beauty', 'perfume', 'shampoo', 'skin care']},
    {title:'Toys', 'tags': ['toy']},
    {title:'Fashion', 'tags': ['fashion', 'shoes', 'bags']},
  ]

export function createCategories(products){
  categorySection.innerHTML = "";
  categoryHeading.textContent = 'Shop by category';

  categorySection.appendChild(categoryHeading);
  
  categories.forEach((category) => {
    const wrapper = document.createElement('div');
    wrapper.classList.add('category-wrapper');

    const title = document.createElement('h3');
    title.classList.add('category-title');
    title.textContent = category.title;

    const categoryScroll = document.createElement('div');
    categoryScroll.classList.add('category-scroll')

    const categoryProduct = products.filter((product) => {
      return product.tags.some((tag)=> 
      category.tags.includes(tag.toLowerCase())
    );
    })

    categoryProduct.forEach((product) => {
      const productCard = createProductCard(product);
      categoryScroll.appendChild(productCard);
    })

    wrapper.append(title, categoryScroll);

    categorySection.appendChild(wrapper);
  })
}
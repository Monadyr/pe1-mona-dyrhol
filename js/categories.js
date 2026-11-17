import { createProductCard } from "./products-card.js";

const categorySection = document.querySelector('.category-section');
const categoryHeading = document.querySelector('.category-heading');

// Using tags from the API to create different categories
export const categories = [
    {title: 'Electronics', 'tags': ['electronics', 'watch', 'audio', 'storage', 'headphones']},
    {title:'Beauty', 'tags': ['beauty', 'perfume', 'shampoo', 'skin care']},
    {title:'Fashion', 'tags': ['fashion', 'shoes', 'bags']},
    {title: 'Watches', 'tags': ['watch', 'watches']},
    {title:'Toys', 'tags': ['toy']},
  ]

export function createCategories(products){
  categorySection.innerHTML = "";
  categoryHeading.textContent = 'Shop by category';

  categorySection.appendChild(categoryHeading);

  categories.slice(0,3).forEach((category) => {
    const wrapper = document.createElement('div');
    wrapper.classList.add('category-wrapper');

    const link = document.createElement('a');
    link.href = `../category/index.html?category=${category.title}`;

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

    link.appendChild(title);
    wrapper.append(link, categoryScroll);

    categorySection.appendChild(wrapper);
  })
}
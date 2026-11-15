const API_URL = 'https://v2.api.noroff.dev/online-shop';
export let allProducts = [];

// Fetch all products
export async function fetchProducts() {
    const response = await fetch(API_URL);

    if(!response.ok){
      throw new Error(`API Error! Status ${response.status}`);
    }

    const result = await response.json();
    allProducts = result.data;
    console.log(allProducts)

    return allProducts
}

// Fetch product by ID
export async function fetchProductById(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if(!response.ok){
    throw new Error(`API Error! Status ${response.status}`);
  }

  const result = await response.json();
  console.log(result.data)

  return result.data;
}
const API_URL = 'https://v2.api.noroff.dev/online-shop';
export let allProducts = [];

export async function fetchProducts() {
  try {
    const response = await fetch(API_URL);
    if(!response.ok){
      throw new Error(`API Error! Status ${response.status}`);
    }
    const result = await response.json();
    allProducts = result.data;
    console.log(allProducts)

    return allProducts
  }catch(error){
    throw error;
  }
}
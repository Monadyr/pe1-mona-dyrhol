# EME

## Description
This is a responsive multi-page online store called EME. 

I developed this website as part of my first year Project Exam in Frontend Development at Noroff.

The website provides an interactive online shopping experience where users can browse products, explore categories, search for specific items, view product details, register a user, log in, manage their shopping cart, complete a simulated checkout process and view order history in profile.

Product data is retrieved from the Noroff API, which is also used for user registration and authentication.

The main focus of this project is to combine responsive design, accessibility, user experience and dynamic functionality using HTML, CSS and vanilla JavaScript.

## Getting Started
1.	Clone this repository.
2.	Open `index.html` in your browser.

## Live Website
The website is deployed using GitHub Pages.

[https://monadyr.github.io/pe1-mona-dyrhol/index.html]


## File Structure
The project is organized into separate folders to improve readability, maintainability and code reuse.

### Folders
- `assets/` – Contains images, icons and visual resources.
- `css/` – Contains stylesheets for individual pages and reusable components.
- `js/` – Contains JavaScript modules and application logic.
- `HTML` files is organized into separate folders. 

## Pages

### Product Feed
The product feed displays products retrieved from the Noroff API.
- Hero section featuring a slogan and a product carousel.
- Carousel displays the 3 highest-rated products in.
- Product section displays 12 products per page with pagination.
- Product section also add automatic scrolling to the top of the section when navigating between pages.
- Category section have hardcoded titles and retrives products from API.
- Reusable product card components.

### Product Categories
Users can browse all products based on the chosen category and use sorting options.
- Dynamic category navigation in navigation bar.
- Category-specific product listings.
- Sorting by rating, best price and on sale.
- Reusable product card components.

### Product Details
Each product has a detailed page displaying more information from about the product from API.
- Product image and title.
- Product description.
- Price and discounted price if available.
- Product rating.
- Reviews if available.
- Product tags.
- Add-to-cart button when the user is logged in.
- Add-to-cart button is replaced with an informative text when user is logged out.
- Add-to-cart button saves the product to localStorages and update the cart.
- Share icon with sharing functionality or copying product URL.
- Unique product ID.

### Cart
Users can add products to their shopping cart and edit their selected products before continuing to checkout.
- Products are retrieved from localStorage
- Quantity arrows can add or remove product.
- Clear all button to remove all product from the cart.
- Calculate price that updates when quantity changes.

### Checkout
The checkout page shows users a review of products and complete a simulated order.
- Product summary with price, quantity and calculated total price.
- Shipping information form with autocomplete of name and email from login.
- Payment information form with 4 different option. 
- Completing checkout saves a orderKey in localStorage and order in sessionStorage, before clearing the cart from localStorage.
- No actual payments are processed, and no products are delivered. The checkout is only simulated. 

### Success
The success page shows the user a confirmation.
-Confirmation message.
-Products retrieved from sessionStorage and displayed on page.
-Shipping and payment information retrieved from sessionStorage and displayed on page.

### Register
Users can create an account from the Noroff API.
- User registration with first name, last name, email password and repeated password.
- Form validation.
- Feedback for invalid input and authentication errors.
- Navigation based on the user's login status.

### Log in
Users can log in with the registered account from the Noroff API.
- Email
- Password
- From validation
- Feedback for invalid input and authentication errors.
- Login is saved in sessionStorage.
- Navigation based on the user's login status.

### Profile
The profile page manage user information and order history.
- Displays users full name with a welcome message.
- Displays the user's order history retrieved from localStorage, based on the logged in user and date stamp.
- Logout functionality.

## Features
### Product Search
The navigation bar includes a search bar available throughout the website.
- Search product while typing.
- Search is based on product titles and tags.
- Reusable product card components, navigating to product details.
- Feedback when no matching products are found.

### Navigation and Footer
The website provides consistent navigation across pages.
- Responsive navigation bar.
- Hamburger menu on smaller screens displaying category links.
- Search bar.
- Shopping cart indicator.
- Account navigation based on login status.

- Responsive footer.
- Dropdown elements with delivery information, payment option, and contact.
- Terms & Conditions and Privacy page.
- Account navigation based on login status.
- Copyright with automaticlly updated year. 

## Design and User Experience
The website is designed with a focusing on creating a user friendly, consistent and visually appealing shopping experience.

The layout adapts to different screen sizes, allowing users to browse on mobile, tablet and desktop screens.

Reusable card components, consistent typography, spacing, colors and interactive elements helps maintaining a cohesive visual identity throughout this website.

Visual feedback is provided through hover effects, active states, loading indicators and error messages.

## Accessibility
Accessibility was considered throughout the development process to make the website easier to navigate and interact with.

Accessibility features include:
- Semantic HTML elements.
- Logical heading structure.
- Accessible form labels.
- ARIA attributes.
- Keyboard navigation.
- Accessible buttons and links.
- Disabled pagination buttons when navigation is unavailable.
- Hidden navigation links removed from keyboard navigation when the hamburger menu is closed on smaller screens.

## Technologies Used
HTML 
CSS3 
Vanilla JavaScript
Noroff API
LocalStorage and sessionStorage
Git 
GitHub
GitHub Pages

## Code Structure
Each HTML page has one JavaScript module to improve readability and maintainens.  
JavaScript modules uses export and import to shared functions, reduce duplication and following DRY.
CSS stylesheet are organized into different functionality files to following DRY consept and improve readability.

## API Integration
The website uses Noroff API to retrieve information about product data. 
Noroff API also handle user registration and authentication.
API requests are using the Fetch API and async/await.
Error handling is implemented using try/catch to give feedback if requests fail.
Loading spinners are displayed while product data is loading.

Noroff API Documentation:  
https://docs.noroff.dev/docs/v2/basic/online-shop
https://v2.api.noroff.dev/docs/static/index.html#/online-shop/get_online_shop__id_
https://docs.noroff.dev/docs/v2/auth/register

## Data Storage
### Local Storage
LocalStorage is used to store:
- Shopping cart.
- Product quantities.
- Previous simulated orders.

### Session Storage
Session storage is used to store:
- User authentication token.
- User first name and last name.
- User email.
- Current order confirmation.

## Error Handling and Loading States
- Loading spinners is displayed while retrieving product data.
- Error messages are shown if the API requests fail.
- Search bar is displaying a informativ message when there is no search result.
- Register and login page have message feedback when login og register fails due to user mistake.
- Form validation.
- Text feedback in cart when user tries to proceed when cart is empty or logged out.
- Alert is displayed if user tries to complete checkout with a empty cart or when logged out.

## Acknowledgements
- Noroff School of Technology and Digital Media.
- Noroff API for providing product data and authentication.

## AI_Log
AI was used for brainstorming, explaining JavaScript consepts, help with debugging by describing errors.
-	Brainstorming design ideas and name
-	Explaning different JavaScript consepts
-	Explaning ReferenceError and TypeError
-	Explaning Validation errors
-	Debugging by describing errors
-	Improve spelling
-	For more detailed log, see the AI log in refelection report.

## Known limitation
-	Order history is stored in localStorage and will be not be saved if the user switch browsers.

## Author
Mona Dyrhol

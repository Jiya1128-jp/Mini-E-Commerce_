# Mini E-Commerce React Project

## About the Project
This is a small mini e-commerce application made using React.  
The purpose of this project is to understand basic React concepts like components, state, and handling user actions.

The project is kept simple as per the assignment instructions.

---

## Technologies Used
- React
- JavaScript
- HTML
- CSS

No backend is used in this project.  
Product data is stored as mocked data.

---

## Features

### Product List
- Displays products in a simple grid
- Each product shows:
  - Name
  - Price
  - Category
  - Stock status
- Add to Cart button is disabled if the product is out of stock

### Search
- User can search products by name
- Search works in real time
- Shows message when no product is found

### Cart
- Products can be added to the cart
- Products can be removed from the cart
- Cart shows:
  - Items added
  - Total number of items
  - Total price
- Shows “Cart is empty” when no items are added

---

## State Management
- React useState hook is used
- Cart data and search input are managed using state
- UI updates automatically when state changes

# shopping-cart-redux

A React Native shopping cart application using advanced redux

## Project Structure

shopping-cart-redux
├── LICENSE
├── README.md
├── Screenshots/ # list of screenshots
├── Documents/
│   ├── report.tex
│   └── report.pdf # Report for lab
└── ShoppingCartRedux
    └── src/
        ├── store/
        │   ├── index.js             # Redux Store configuration
        │   ├── productSlice.js      # Product State management
        │   └── cartSlice.js         # Cart State management
        ├── screens/
        │   ├── ProductListScreen.js # Main product list
        │   └── CartScreen.js        # Shopping Cart View
        ├── components/
        │   ├── ProductCard.js       # Individual product display
        │   └── CartItem.js          # Cart Item display
        └── api/
            └── products.js          # API service

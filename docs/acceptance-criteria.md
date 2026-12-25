# Acceptance Criteria

## Browse products

- The product page shows available products.
- Each displayed product has a name and recognizable price.
- A loading or empty state is shown when appropriate.

## Search and filter products

- Entering text narrows products using the search rule implemented by the UI/API.
- Filters reduce the visible product list according to the selected criteria.
- Clearing search or filters restores the appropriate product list.

## View product details

- Selecting a product opens its detail view.
- The detail view shows the product's name, description, price, and available image or placeholder.
- A missing or invalid product identifier shows a clear not-found or error state.

## Add and remove items from the cart

- Adding a product creates one cart row.
- Adding the same product again increases its quantity instead of creating a duplicate row.
- The cart count reflects the total quantity of items.
- Removing an item removes its cart row and recalculates totals.

## Update item quantities

- Quantity can be increased and decreased through the cart controls.
- Quantity cannot be less than one.
- Changing quantity recalculates the item subtotal and cart subtotal correctly.

## Submit checkout details

- Required delivery/contact fields are identified and validated.
- Invalid or missing required values prevent submission and show useful messages.
- A valid submission creates a mock order and includes no real payment information.
- Product prices and totals are calculated by the server, not trusted from the browser.

## View order confirmation

- A successful mock order shows a confirmation with its order identifier.
- The confirmation contains the ordered items and server-calculated total.
- A confirmation for an invalid or unknown identifier shows a clear error or not-found state.

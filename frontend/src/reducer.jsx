export const initialState = {
  basket: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_BASKET':
      const existingItemIndex = state.basket.findIndex(
        (basketItem) => basketItem.id === action.item.id
      );

      let updatedBasket = [...state.basket];

      if (existingItemIndex >= 0) {
        // Safe Object Copy: Create a brand new object for the item to prevent mutation double-runs
        updatedBasket[existingItemIndex] = {
          ...state.basket[existingItemIndex],
          quantity: (state.basket[existingItemIndex].quantity || 1) + 1
        };
      } else {
        // Brand new item entry
        updatedBasket.push({ ...action.item, quantity: 1 });
      }

      return {
        ...state,
        basket: updatedBasket,
      };

    case 'DECREMENT_QUANTITY':
      const targetIndex = state.basket.findIndex(
        (basketItem) => basketItem.id === action.id
      );

      let decrementedBasket = [...state.basket];

      if (targetIndex >= 0) {
        if (decrementedBasket[targetIndex].quantity > 1) {
          // Safe Object Copy for decrementing
          decrementedBasket[targetIndex] = {
            ...state.basket[targetIndex],
            quantity: decrementedBasket[targetIndex].quantity - 1
          };
        } else {
          decrementedBasket.splice(targetIndex, 1);
        }
      }

      return {
        ...state,
        basket: decrementedBasket,
      };

    case 'REMOVE_FROM_BASKET':
      return {
        ...state,
        basket: state.basket.filter((item) => item.id !== action.id),
      };

    default:
      return state;
  }
};

export default reducer;
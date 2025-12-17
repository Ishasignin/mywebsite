import { createContext, useContext, useEffect, useReducer } from "react";
// import axios from "axios"; // No longer needed
import reducer from "../reducer/productReducer";

const AppContext = createContext();

const initialState = {
  isLoading: false,
  isError: false,
  products: [],
  featureProducts: [],
  isSingleLoading: false,
  singleProduct: {},
};

// // Dummy data
// const dummyProducts = [
//   { id: 1, name: "Product One", featured: true },
//   { id: 2, name: "Product Two", featured: false },
//   { id: 3, name: "Product for", featured: true },
//   { id: 4, name: "Product five", featured: true },
//   { id: 5, name: "Product six", featured: true },
//   { id: 6, name: "Product seven", featured: true },
//   { id: 7, name: "Product aath", featured: true },
//   { id: 8, name: "Product The", featured: true },
// ];

// const dummySingleProduct = {
//   id: 1,
//   name: "Product One",
//   description: "This is a dummy product for testing.",
//   price: 100,
//   featured: true,
// };
// Dummy data with image URLs
const dummyProducts = [
  {
    id: 1,
    name: "Product One",
    featured: true,
    image: "https://via.placeholder.com/300x200?text=Product+One",
    price: 100,
    description: "Description for Product One"
  },
  {
    id: 2,
    name: "Product Two",
    featured: false,
    image: "https://via.placeholder.com/300x200?text=Product+Two",
    price: 150,
    description: "Description for Product Two"
  },
  {
    id: 3,
    name: "Product Three",
    featured: true,
    image: "https://via.placeholder.com/300x200?text=Product+Three",
    price: 200,
    description: "Description for Product Three"
  }
];

const dummySingleProduct = {
  id: 1,
  name: "Product One",
  description: "This is a dummy product for testing.",
  price: 100,
  featured: true,
  image: "https://via.placeholder.com/600x400?text=Product+One+Detail"
};
const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const getProducts = async () => {
    dispatch({ type: "SET_LOADING" });
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch({ type: "SET_API_DATA", payload: dummyProducts });
    } catch (error) {
      dispatch({ type: "API_ERROR" });
    }
  };

  const getSingleProduct = async () => {
    dispatch({ type: "SET_SINGLE_LOADING" });
    try {
      await new Promise((resolve) => setTimeout(resolve, 300));
      dispatch({ type: "SET_SINGLE_PRODUCT", payload: dummySingleProduct });
    } catch (error) {
      dispatch({ type: "SET_SINGLE_ERROR" });
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <AppContext.Provider value={{ ...state, getSingleProduct }}>
      {children}
    </AppContext.Provider>
  );
};

// custom hooks
const useProductContext = () => {
  return useContext(AppContext);
};

export { AppProvider, AppContext, useProductContext };

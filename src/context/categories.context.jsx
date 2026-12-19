import { createContext, useState, useEffect } from "react";
import { getCategoriesAndDocuments } from "../utils/firebase";

export const CategorieContext = createContext({
  categoryMap: {},
});

export const CategorieProvider = ({ children }) => {
  const [categoryMap,setCategoryMap] = useState({});


  useEffect(() => {
    const getCategoryMap = async () => {
      const categoryMap = await getCategoriesAndDocuments();
      setCategoryMap(categoryMap)

    };
    getCategoryMap()
  }, []);

  const value = {categoryMap}

  return (
    <CategorieContext.Provider value={value}>{children}</CategorieContext.Provider>
  );
};

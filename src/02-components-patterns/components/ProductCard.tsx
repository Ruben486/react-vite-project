import { createContext, type ReactElement } from "react";
import styles from "../styles/styles.module.css";
import { useProduct } from "../hooks/useProduct";

import type { Product, ProductContextProp} from "../interfaces/interfaces";

// eslint-disable-next-line react-refresh/only-export-components
export const ProductContext = createContext({} as ProductContextProp);
const { Provider } = ProductContext



/* interface ProductButtonsProps {
  counter: number,
  increaseBy: (value: number) => void
}; */

export interface ProductCardProps {
  product: Product;
  children?: ReactElement | ReactElement[];
  className?: string;
  style?:  React.CSSProperties | undefined;

};
export const ProductCard = ({ children, product,className,style}: ProductCardProps) => {
  const { counter, increaseBy } = useProduct()

  return (
    <Provider value={{
      counter,
      increaseBy,
      product,
    }}>

      <div className={`${styles.productCard} ${className}`} style={ style }>
        {children}
        {/* <ProductImage img={product.img} />
      <ProductTitle title={product.title} />
      <ProductButtons counter={counter} increaseBy={increaseBy} /> */}
      </div>
    </Provider>
  );
};



import type { JSX } from "react";
import type { TitleProps } from "../components/ProductTitle";
import type { ProductCardProps } from "../components/ProductCard";
import type { ImageProps } from "../components/ProductImage";


export interface Product {
  id: string;
  title: string,
  img?: string
}

export interface ProductContextProp {
  counter: number,
  increaseBy: (value: number) => void,
  product: Product,
};

export interface ProductCardHOCProps {
  ({ children, product }: ProductCardProps ): JSX.Element,
  Image: ({ img, className }: ImageProps) => JSX.Element;
  Title: (Props: TitleProps) => JSX.Element;
  Buttons: ({ counter, increaseBy,className }:
     { counter?: number, increaseBy?: (value: number) => void,className?:string }) => JSX.Element;
}

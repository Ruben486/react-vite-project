import type { JSX } from "react/jsx-runtime";
import { lazy, type LazyExoticComponent } from "react";
import { NoLazy } from "./pages/NoLazy";

// import { LazyPage1, LazyPage2, LazyPage3 } from "../01-lazyload/pages";
const LazyLayout = lazy(() => import("./components/layout/LazyLayout"));
//const Lazy2 = lazy(() => import("../01-lazyload/pages/LazyPage2"));
//const Lazy3 = lazy(() => import("../01-lazyload/pages/LazyPage3"));

type JSXComponent = () => JSX.Element

interface Route {
    to: string,
    path: string,
    Component: LazyExoticComponent<JSXComponent> | JSXComponent,
    name: string
};

export const routes:Route[] = [
    {
        path: '/lazyload/*',
        to: '/lazyload/',
        Component: LazyLayout,
        name: 'Lazy Dash',
    },
    {
        path: 'no-lazy',
        to: '/no-lazy',
        Component: NoLazy,
        name: 'No Lazy',
    },
    
];

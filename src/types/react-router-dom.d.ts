declare module 'react-router-dom' {
  import { ComponentType, ReactNode } from 'react';
  
  export interface Location {
    pathname: string;
    search: string;
    hash: string;
    state: any;
    key: string;
  }

  export function useLocation(): Location;
  
  export interface RouteObject {
    path?: string;
    element?: ReactNode;
    children?: RouteObject[];
  }
  
  export function createBrowserRouter(routes: RouteObject[]): any;
  export const RouterProvider: ComponentType<{ router: any }>;
}
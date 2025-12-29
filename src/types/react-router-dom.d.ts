declare module 'react-router-dom' {
  import { ComponentType } from 'react';
  
  export interface Location {
    pathname: string;
    search: string;
    hash: string;
    state: any;
    key: string;
  }

  export function useLocation(): Location;
}
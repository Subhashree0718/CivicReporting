declare module "expo-linear-gradient" {
  import * as React from "react";
  import { ViewProps } from "react-native";

  export interface LinearGradientProps extends ViewProps {
    colors: (string | number)[];
    start?: { x: number; y: number };
    end?: { x: number; y: number };
    locations?: number[];
  }

  export const LinearGradient: any;
}

namespace JSX {
  type Element = any;
  type IntrinsicElements = any;
  type ElementClass = any;
  type ElementAttributesProperty = any;
  type ElementChildrenAttribute = any;
  type IntrinsicAttributes = any;
  type IntrinsicClassAttributes<T> = any;
}

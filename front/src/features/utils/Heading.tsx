import React from "react";
import { getColor, getFont, getFontSize, getFontWeigth } from "./themeUtils";
import { theme } from "./theme";
import styled from "styled-components";

interface HeadingProps {
  variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: keyof typeof theme.sizes;
  color?: keyof typeof theme.colors;
  font?: keyof typeof theme.fonts;
  weight?: keyof typeof theme.weights;
  margin?: keyof typeof theme.sizes;
  align?: "left" | "center" | "right"; // Prop to control text alignment
  children?: React.ReactNode;
}

const HeadingBase = styled.span.withConfig({
  shouldForwardProp: (prop) =>
    !["size", "color", "font", "weight", "margin", "align"].includes(prop),
})<HeadingProps>`
  font-size: ${(props) => getFontSize(props.size)};
  color: ${(props) => getColor(props.color)};
  font-family: ${(props) => getFont(props.font)};
  font-weight: ${(props) => getFontWeigth(props.weight)};
   margin: ${(props) => getFontSize(props.margin)} 0;
  background-color: transparent;
`;

const Heading = ({
  variant = "h1",
  size,
  color = "onSurface",
  font = "primary",
  weight = "bold",
  margin,
  align = "left",
  children,
  ...props
}: HeadingProps) => {
  const Element = variant as keyof JSX.IntrinsicElements;

  // Define size based on variant if not provided
  const defaultSize: Record<"h1" | "h2" | "h3" | "h4" | "h5" | "h6", keyof typeof theme.sizes> = {
    h1: "xxxlarge",
    h2: "xxlarge",
    h3: "xlarge",
    h4: "large",
    h5: "medium",
    h6: "small",
  };

  return (
    <div style={{display: 'flex', justifyContent: align}}>

    <HeadingBase
      {...props}
      as={Element}
      size={size || defaultSize[variant]}
      color={color}
      font={font}
      weight={weight}
      margin={margin}
      >
      {children}
    </HeadingBase>
      </div>
  );
};

export default Heading;

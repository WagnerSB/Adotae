import React from "react";
import { getColor, getFont, getFontSize, getFontWeigth } from "./themeUtils";
import { theme } from "./theme";
import styled from "styled-components";

interface TypographyProps {
  variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: keyof typeof theme.sizes;
  margin?: keyof typeof theme.sizes;
  color?: keyof typeof theme.colors;
  font?: keyof typeof theme.fonts;
  weight?: keyof typeof theme.weights;
  isTitle?: boolean;
  children?: React.ReactNode;
}

const TypographyBase = styled.span.withConfig({
  shouldForwardProp: (prop) =>
    !["size", "color", "font", "weight", "margin"].includes(prop),
})<TypographyProps>`
  font-size: ${(props) => getFontSize(props.size)};
  color: ${(props) => getColor(props.color)};
  font-family: ${(props) => getFont(props.font)};
  font-weight: ${(props) => getFontWeigth(props.weight)};
  background-color: transparent;
  margin: ${(props) => getFontSize(props.margin)} 0;
`;

const Typography = ({
  size = "medium",
  color = "onSurface",
  font = "primary",
  weight = "regular",
  isTitle = false,
  margin,
  children,
  ...props
}: TypographyProps) => {
  return (
    <div>
      <TypographyBase
        {...props}
        color={color}
        size={size}
        font={font}
        weight={weight}
        margin={margin}
      >
        {children}
      </TypographyBase>
    </div>
  );
};

export default Typography;

import React from "react";
import { getColor, getFont, getFontSize, getFontWeigth } from "./themeUtils";
import { theme } from "./theme";
import styled from "styled-components";

interface TypographyProps {
  size?: keyof typeof theme.sizes;
  margin?: keyof typeof theme.sizes;
  color?: keyof typeof theme.colors;
  font?: keyof typeof theme.fonts;
  weigth?: keyof typeof theme.weights;
  isTitle?: boolean;
  children?: React.ReactNode;
}

const TypographyBase = styled.span<TypographyProps>`
  font-size: ${(props) => getFontSize(props.size)};
  color: ${(props) => getColor(props.color)};
  font-family: ${(props) => getFont(props.font)};
  font-weight: ${(props) => getFontWeigth(props.weigth)};
  background-color: transparent;
  margin: ${(props) => getFontSize(props.margin)} 0;
`;

const Typography = ({
  size = "medium",
  color = theme.colors.onSurface,
  font = theme.fonts.primary,
  weigth = theme.weights.regular,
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
        weigth={weigth}
        margin={margin}
      >
        {children}
      </TypographyBase>
    </div>
  );
};

export default Typography;

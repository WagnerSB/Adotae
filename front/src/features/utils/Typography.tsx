import React from "react";
import { getColor, getFont, getFontSize } from "./themeUtils";
import {  theme } from "./theme";
import styled from "styled-components";

interface TypographyProps {
  size?: keyof typeof theme.sizes;
  color?: keyof typeof theme.colors;
  font?: keyof typeof theme.fonts;
  isTitle?: boolean;
  children: React.ReactNode;
}

const TypographyBase = ({
  size = "medium",
  color = theme.colors.text,
  font = theme.fonts.primary,
  isTitle = false,

  children,
  ...props
}: TypographyProps) => {
  return (
    <div {...props}>
      <span>{children}</span>
      {isTitle && <div className="title-bar" />}
    </div>
  );
};

const Typography = styled(TypographyBase)`
  font-size: ${(props) => getFontSize(props.size)};
  color: ${(props) => getColor(props.color)};
  font-family: ${(props) => getFont(props.font)};
  .title-bar {
    width: 100%; 
    height: 2px; 
    background-color: ${theme.colors.secondary}; 
    margin-top: 8px; 
  }
`;

export default Typography;

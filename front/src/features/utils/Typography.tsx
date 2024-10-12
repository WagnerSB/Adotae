import React from "react";
import { getColor, getFontSize } from "./themeUtils";
import {  theme } from "./theme";
import styled from "styled-components";

interface TypographyProps {
  size?: keyof typeof theme.typography;
  color?: keyof typeof theme.colors;
  children: React.ReactNode;
}

const TypographyBase = ({
  size = "medium",
  color,
  children,
  ...props
}: TypographyProps) => {
  return <span {...props}>{children}</span>;
};

const Typography = styled(TypographyBase)`
  font-size: ${(props) => getFontSize(props.size)};
  color: ${(props) => getColor(props.color)};
`;

export default Typography;

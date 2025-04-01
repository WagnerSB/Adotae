import styled from "styled-components";
import { theme } from "./theme";
import React from "react";

export const PaginationButton = styled.button`
  display:flex;
  justify-content: center;
  background-color: ${theme.colors.primary};
  color: ${theme.colors.onPrimaryContainer};
  font-weight: bold;
  padding: 0.7rem 1rem;
  border: none;
  border-radius: 8px;
  font-size: ${theme.sizes.paragraph};
  cursor: pointer;
  margin: 0 1rem;

  &:hover {
    background-color: ${theme.colors.primaryContainer};
  }
  &:active {
    background-color: ${theme.colors.primary};
    transform: scale(0.98);
    transition: transform 0.3s ease;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

interface ButtonProps {
  onClick?: () => void;
  variant?: "filled" | "outlined" | "disabled";
  colorType?: "primary" | "secondary" | "tertiary";
  align?: "left" | "center" | "right";
  children?: React.ReactNode;
  disabled?: boolean;
  style?: React.CSSProperties;
}

const ButtonWrapper = styled.div.withConfig({
shouldForwardProp: (prop) =>
  !["variant", "colorType", "align"].includes(prop),
})<ButtonProps>`
  display: flex;
  justify-content: ${(props) =>
    props.align === "center"
      ? "center"
      : props.align === "right"
      ? "flex-end"
      : "flex-start"};
  width: 100%;
`;

const FlexButton = styled.button.withConfig({
  shouldForwardProp: (prop) =>
    !["variant", "colorType", "align"].includes(prop),
})<ButtonProps>`
  background-color: ${(props) => {
    if (props.variant === "outlined" || props.variant === "disabled")
      return props.theme.colors.surface;
    if (props.colorType === "primary")
      return props.theme.colors.onPrimary;
    if (props.colorType === "secondary")
      return props.theme.colors.onSecondaryContainer;
    return props.theme.colors.onTertiaryContainer;
  }};
  color: ${(props) => {
    if (props.variant === "outlined") {
      if (props.colorType === "primary")
        return props.theme.colors.onPrimaryContainer;
      if (props.colorType === "secondary")
        return props.theme.colors.onSecondaryContainer;
      return props.theme.colors.onTertiaryContainer;
    }
    return props.theme.colors.surface;
  }};
  border: ${(props) =>
    props.variant === "outlined"
      ? `2px solid ${
          props.colorType === "primary"
            ? props.theme.colors.onPrimaryContainer
            : props.colorType === "secondary"
            ? props.theme.colors.onSecondaryContainer
            : props.theme.colors.onTertiaryContainer
        }`
      : "none"};
  border-radius: 5px;
  padding: 10px 20px;
  cursor: ${(props) =>
    props.disabled || props.variant === "disabled" ? "not-allowed" : "pointer"};
  font-weight: bold;

  &:hover {
    background-color: ${(props) => {
      if (props.variant === "outlined" || props.variant === "disabled")
        return props.theme.colors.surface;
      if (props.colorType === "primary")
        return theme.colors.surface;
      if (props.colorType === "secondary")
        return props.theme.colors.secondaryContainer;
      return props.theme.colors.tertiaryContainer;
    }};
    color: ${(props) => {
    if (props.variant === "outlined" || props.variant === "disabled")
      return props.theme.colors.surface;
    if (props.colorType === "primary")
      return theme.colors.onPrimaryContainer;
    if (props.colorType === "secondary")
      return props.theme.colors.secondaryContainer;
    return props.theme.colors.tertiaryContainer;
  }};
    border: ${(props) =>
      props.variant === "filled"
        ? `2px solid ${
            props.colorType === "primary"
              ? props.theme.colors.onPrimaryContainer
              : props.colorType === "secondary"
              ? props.theme.colors.onSecondaryContainer
              : props.theme.colors.onTertiaryContainer
          }`
        : "none"};
  }

  &:disabled {
    background-color: ${(props) => props.theme.colors.accent};
    color: ${(props) => props.theme.colors.textDisabled};
  }
`;

export const Button = ({
  variant = "filled",
  colorType = "primary",
  align = "left",
  disabled = false,
  children,
  ...props
}: ButtonProps) => {
  return (
    <ButtonWrapper align={align}>
      <FlexButton
        variant={variant}
        colorType={colorType}
        disabled={disabled || variant === "disabled"}
        {...props}
      >
        {children}
      </FlexButton>
    </ButtonWrapper>
  );
};

export default Button;

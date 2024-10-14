import styled from "styled-components";
import { theme } from "./theme";

interface ButtonProps {
  variant?: "filled" | "outlined" | "disabled";
  colorType?: "primary" | "secondary" | "tertiary";
  align?: "left" | "center" | "right";
  disabled?: boolean;
}

const ButtonWrapper = styled.div<ButtonProps>`
  display: flex;
  justify-content: ${(props) =>
    props.align === "center"
      ? "center"
      : props.align === "right"
      ? "flex-end"
      : "flex-start"};
  width: 100%;
`;

const FlexButton = styled.button<ButtonProps>`
  background-color: ${(props) => {
    if (props.variant === "outlined" || props.variant === "disabled")
      return props.theme.colors.surface;
    if (props.colorType === "primary")
      return props.theme.colors.onPrimaryContainer;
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

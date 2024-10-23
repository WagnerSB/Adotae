import styled from "styled-components";
import { theme } from "./theme";

interface InputProps {
  type?: string;
  placeholder?: string;
}

const Input = styled.input<InputProps>`
  background-color: ${theme.colors.onPrimaryContainer};
  border: 0.5px solid ${ theme.colors.onSurface};
  padding: 10px 10px;
  border-radius: 5px;
  font-size: 1rem;
  width: 100%;
  margin-bottom: ${theme.sizes.xsmall};
  box-sizing: border-box;

  &:focus {
    outline: none;
    border: ${theme.borders.rounded};
  }
`;

export default Input;

import styled from "styled-components";
import { theme } from "./theme";

interface InputProps {
  type?: string;
  placeholder?: string;
}

const Input = styled.input<InputProps>`
  background-color: ${theme.colors.secondaryContainer};
  border: 1px solid ${ theme.colors.onSecondary};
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

import styled from "styled-components";

interface InputProps {
  type?: string;
  placeholder?: string;
}

const Input = styled.input<InputProps>`
  background-color: ${(props) => props.theme.colors.background};
  border: 1px solid ${(props) => props.theme.colors.primary};
  padding: 10px;
  border-radius: 5px;
  font-size: 1rem;
  width: 100%; 
  margin-bottom: 15px;

  &:focus {
    outline: none;
    border-color: ${(props) =>
      props.theme.colors.highlight}; 
  }
`;

export default Input;

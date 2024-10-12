import styled from "styled-components";

const Button = styled.button`
  background-color: ${(props) => props.theme.colors.primary}; 
  color: ${(props) => props.theme.colors.background}; 
  border: none;
  border-radius: 5px;
  padding: 10px 20px;
  cursor: pointer;
  font-weight: bold;

  &:hover {
    background-color: ${(props) =>
      props.theme.colors.highlight}; 
  }

  &:disabled {
    background-color: ${(props) =>
      props.theme.colors.accent}; 
    cursor: not-allowed;
  }
`;

export default Button;

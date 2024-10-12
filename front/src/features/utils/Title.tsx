import styled from "styled-components";

interface TitleProps {
  size?: "small" | "medium" | "large"; 
}

const getSize = (size?: "small" | "medium" | "large") => {
  switch (size) {
    case "small":
      return "1rem";
    case "medium":
      return "2rem";
    case "large":
      return "3rem";
    default:
      return "2rem"; 
  }
};

const Title = styled.h1<TitleProps>`
  color: ${(props) => props.theme.colors.primary}; 
  font-size: ${(props) =>
    getSize(props.size)};
  font-weight: bold;
  text-align: center; 
  margin: 20px 0;
`;

export default Title;

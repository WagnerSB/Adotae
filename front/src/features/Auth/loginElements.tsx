import styled from "styled-components";
import { theme } from "../utils/theme";

export const BackgroundModal = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background-color: ${theme.colors.onPrimaryContainer};
  padding: 2% 5%; 

  @media (max-width: 768px) {
    margin-top: 4rem;
  }
`;

export const FormGrid = styled.form`
  display: grid;
  grid-template-columns: repeat(3, 300px);
  grid-template-rows: repeat(4, 80px);
  gap: 25px;
  width: 100%;
  max-width: 1100px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 5px;

  }
`;
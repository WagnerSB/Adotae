import styled from "styled-components";
import { theme } from "../utils/theme";

export const BackgroundModal = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background-color: ${theme.colors.onPrimaryContainer};
  padding: 2% 10%;
`;
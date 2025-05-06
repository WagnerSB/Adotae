import React, { useState } from "react";
import styled from "styled-components";
import { theme } from "./theme";
import { PiEye, PiEyeClosed } from "react-icons/pi";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const StyledInput = styled.input`
  background-color: ${theme.colors.onPrimaryContainer};
  border: 0.5px solid ${theme.colors.onSurface};
  padding: 10px 40px 10px 10px;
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

const Wrapper = styled.div`
  position: relative;
`;

const ToggleButton = styled.button`
  position: absolute;
  top: 43%;
  right: 10px;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
`;

const Input: React.FC<InputProps> = ({ type = "text", ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <Wrapper>
      <StyledInput
        {...props}
        type={isPassword && showPassword ? "text" : type}
      />
      {isPassword && (
        <ToggleButton type="button" onClick={() => setShowPassword((s) => !s)}>
          {showPassword ? <PiEye size={20} /> : <PiEyeClosed size={20} />}
        </ToggleButton>
      )}
    </Wrapper>
  );
};

export default Input;

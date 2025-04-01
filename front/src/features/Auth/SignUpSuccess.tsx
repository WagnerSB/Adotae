import React from "react";
import styled from "styled-components";
import { theme } from "../utils/theme";
import Heading from "../utils/Heading";
import { useNavigate } from "react-router-dom";
import Button from "../utils/Button";

const Modal = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== "show",
})<{ show: boolean }>`
  display: ${(props) => (props.show ? "flex" : "none")};
  position: fixed;
  z-index: 1000;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  overflow: auto;
  background-color: rgba(0, 0, 0, 0.8);
  justify-content: center;
  align-items: center;
`;

const ContactModalContent = styled.div`
  background-color: ${theme.colors.onPrimaryContainer};
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  color: ${theme.colors.secondary};
  max-width: 600px;
  width: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  
  
`;

const CustomTypography = styled.p`
  font-size: ${theme.sizes.paragraph};
  margin: ${theme.sizes.small};
`;

interface SignUpModalProps {
  show: boolean,
  onClose: ()=> void;
}

const SignUpModal: React.FC<SignUpModalProps> = ({ show, onClose }) => {
    const navigate = useNavigate();

    return (
        <Modal show={show} onClick={onClose}>
            <ContactModalContent onClick={(e) => e.stopPropagation()}>
                <Heading color="primary" margin="none">Cadastro realizado com sucesso!</Heading>
                <CustomTypography>Agora sua ONG passará por um processo de verificação. Em breve, entraremos em contato e sua ONG poderá acessar a plataforma Adote um Pet.</CustomTypography>
                <div>
                    <Button style={{ textAlign: "center" }} onClick={() => navigate("/")}>Voltar à tela inicial</Button>
                </div>
            </ContactModalContent>
        </Modal>
    );
};

export default SignUpModal;
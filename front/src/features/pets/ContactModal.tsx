import React from "react";
import styled from "styled-components";
import { theme } from "../utils/theme";
import Heading from "../utils/Heading";
import { FaWhatsapp, FaInstagram, FaEnvelope } from "react-icons/fa";

interface ContactModalProps {
  show: boolean;
  onClose: () => void;
  ongName: string;
  whatsapp: string;
  instagram: string;
  email: string;
}


const Modal = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== "show", // Filtra a propriedade `show`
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

const CloseButton = styled.span`
  position: absolute;
  top: 20px;
  right: 35px;
  color: #fff;
  font-size: 40px;
  font-weight: bold;
  &:hover,
  &:focus {
    color: #bbb;
    text-decoration: none;
    cursor: pointer;
  }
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
`;

const ContactInfo = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 0.3rem;

  @media (max-width: 600px) {
    display: grid;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
`;

const CustomButton = styled.button`
  background-color: ${theme.colors.primary};
  color: ${theme.colors.onPrimaryContainer};
  font-weight: bold;
  padding: 0.7rem 1rem;
  border: none;
  border-radius: 8px;
  font-size: ${theme.sizes.paragraph};
  cursor: pointer;
  width: 92%;
  margin-top: 0.7rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;

  &:hover {
    background-color: ${theme.colors.primaryContainer};
  }
  &:active {
    background-color: ${theme.colors.primary};
    transform: scale(0.98);
    transition: transform 0.3s ease;
  }
`;

const CustomTypography = styled.p`
  font-size: ${theme.sizes.paragraph};
  margin: ${theme.sizes.small};
`;

const CustomTypographyB = styled.p`
  font-size: ${theme.sizes.small};
  margin: 0.4rem;
  margin-right: 1.2rem;
`;

const ContactModal: React.FC<ContactModalProps> = ({ show, onClose, ongName, whatsapp, instagram, email }) => {
    const handleWhatsappClick = () => {
        // Verifica se o whatsapp só contém digítos
        if (whatsapp && (/^\d+$/.test(whatsapp))) {
            const whatsappUrl = `https://wa.me/${whatsapp}`;
            window.open(whatsappUrl, '_blank');
        } else {
            alert("Número de WhatsApp não disponível.");
        }
    }
    return (
        <Modal show={show} onClick={onClose}>
            <ContactModalContent onClick={(e) => e.stopPropagation()}>
                <Heading color="primary" margin="none">Quer Adotar?</Heading>
                <CustomTypography style={{width:"96%"}}>Para prosseguir com o processo de adoção ou saber mais informações sobre o animal, entre em contato com a ONG responsável!</CustomTypography>
                <Heading size="medium" color="primary" margin="xsmall">{ongName}</Heading>
                <ContactInfo>
                    <ContactItem>
                        <FaWhatsapp size={25} color="green" />
                        <CustomTypographyB>{whatsapp}</CustomTypographyB>
                    </ContactItem>
                    <ContactItem>
                        <FaInstagram size={25} color={theme.colors.primary} />
                        <CustomTypographyB>{instagram}</CustomTypographyB>
                    </ContactItem>
                    <ContactItem>
                        <FaEnvelope size={25} color={theme.colors.primary} />
                        <CustomTypographyB>{email}</CustomTypographyB>
                    </ContactItem>
                </ContactInfo>
                <CustomButton style={{marginTop:"1.5rem"}} onClick={handleWhatsappClick}>Prosseguir para Whatsapp
                    <FaWhatsapp size={25} color={theme.colors.onPrimaryContainer} />
                </CustomButton>
            </ContactModalContent>
        </Modal>
    );
};

export default ContactModal;
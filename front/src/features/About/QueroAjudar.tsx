import React, { useEffect, useState } from 'react';
import Heading from "../utils/Heading";
import styled from "styled-components";
import { theme } from "../utils/theme";
import { FaInstagram,  FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaArrowLeft, FaArrowRight } from "react-icons/fa";

const CustomTypography = styled.p`
  font-size: ${theme.sizes.paragraph};
  margin: ${theme.sizes.small};
`;

const PageDiv = styled.div`
  background-color: ${theme.colors.onPrimaryContainer};
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  color: ${theme.colors.secondary};
  max-width: 1200px;
  width: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const CustomList = styled.ul`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 1rem;
  padding: 0;
  margin: 1rem 0;

  @media (min-width: 600px) {
    grid-template-columns: repeat(3, 1fr);
  }

  li {
    display: flex; 
    align-items: center;
  }
  // Para recriar um 'Ponto'
  li::before {
    content: '';
    width: 0.3rem;
    height: 0.3rem;
    border-radius: 50%;
    background-color: black;
    margin-right: 0.5rem;
  }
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

const ContactItemDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: left;
  margin: 0.5rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  margin-top: 0.2rem;
`;

const CustomTypographyB = styled.p`
  font-size: ${theme.sizes.small};
  margin: 0.4rem;
  margin-right: 1.2rem;
  max-width: 200px;
`;
const OngName = styled.p`
  font-size: ${theme.sizes.paragraph};
  color: ${theme.colors.onPrimary};
  font-weight: bold;
  margin: 0.4rem 0;
`;

const PaginationButton = styled.button`
  display:flex;
  background-color: ${theme.colors.primary};
  color: ${theme.colors.onPrimaryContainer};
  font-weight: bold;
  padding: 0.7rem 1rem;
  border: none;
  border-radius: 8px;
  font-size: ${theme.sizes.paragraph};
  cursor: pointer;
  margin: 0 1rem;

  &:hover {
    background-color: ${theme.colors.primaryContainer};
  }
  &:active {
    background-color: ${theme.colors.primary};
    transform: scale(0.98);
    transition: transform 0.3s ease;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export default function QueroAjudar() {
  const [ongsInfo, setOngsInfo] = useState([{ "name": "", "phone": "", "email": "", "instagram": "" , "address": ""}]);
  const [page, setPage] = useState(1);
  const [totalDocuments, setTotalDocuments] = useState(0);
  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const fetchGetAllOngs = async (page: number) => {
    try {
      const response = await fetch(`${BASE_URL}getAllOngs?page=${page}`);
      if (response.ok) {
        const result = await response.json();
        setOngsInfo(result.documents);
        setTotalDocuments(result.total_documents);
      } else {
        console.error("Erro ao buscar as informações da ONG");
      }
    } catch (error) {
      console.error("Erro ao buscar as informações da ONG:", error);
    }
  };

  useEffect(() => {
    fetchGetAllOngs(page);
  }, [page]);

  const handleNextPage = () => {
    setPage((prevPage) => prevPage + 1);
  };

  const handlePreviousPage = () => {
    setPage((prevPage) => Math.max(prevPage - 1, 1));
  };

  return (
    <PageDiv title='Quem somos?'>
      <Heading color="primary" margin="none">Você sabia que a Adote um Pet aceita doações?</Heading>
      <CustomTypography>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum sollicitudin pellentesque nulla sed egestas. Fusce pellentesque lacinia scelerisque. Etiam est elit, mattis in efficitur id, malesuada vel erat. Ut ac ex massa. Nulla vel tempor urna. In hac habitasse platea dictumst. Aliquam posuere nisi elit, ac dapibus lacus maximus eget. Suspendisse porttitor lorem dui, ac porttitor felis rutrum a. Nulla at neque nisl. Ut ut mollis ex Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum sollicitudin pellentesque nulla sed egestas. Fusce pellentesque lacinia scelerisque. Etiam est elit, mattis in efficitur id, malesuada vel erat. Ut ac ex massa. Nulla vel tempor urna. In hac habitasse platea dictumst. Aliquam posuere nisi elit, ac dapibus lacus maximus eget. Suspendisse porttitor lorem dui, ac porttitor felis rutrum a. Nulla at neque nisl. Ut ut mollis ex.</CustomTypography>
      <Heading size='xmedium' color="primary" margin="none">O que posso doar?</Heading>
      <CustomList>
        <li>Ração, sachês e petiscos</li>
        <li>Roupas para cachorros e gatos</li>
        <li>Camas e cobertores</li>
        <li>Comedouros e Bebedouros</li>
        <li>Brinquedos</li>
        <li>Quantias em dinheiro (PIX ou transferência)</li>
      </CustomList>
      <Heading size="medium" color="primary" margin="none">Para fazer qualquer doação, entre em contato com as ONGs parceiras!</Heading>
      <CustomTypography>Por questões de segurança, chaves PIX e informações para transferência bancária não serão disponibilizadas em nosso site.</CustomTypography>
      <ContactInfo>
        <PaginationButton onClick={handlePreviousPage} disabled={page === 1}>
          <FaArrowLeft size={20} />
        </PaginationButton>
        {ongsInfo.map((ong, index) => (
          <ContactItemDiv key={index}>
            <OngName>{ong.name}</OngName>
            <ContactItem>
              <FaInstagram size={25} color={theme.colors.primary} />
              <CustomTypographyB>{ong.instagram}</CustomTypographyB>
            </ContactItem>
            <ContactItem>
              <FaWhatsapp size={25} color="green" />
              <CustomTypographyB>{ong.phone}</CustomTypographyB>
            </ContactItem>
            <ContactItem>
              <FaEnvelope size={25} color={theme.colors.primary} />
              <CustomTypographyB>{ong.email}</CustomTypographyB>
            </ContactItem>
            <ContactItem>
              <FaMapMarkerAlt size={25} color={theme.colors.primary} />
              <CustomTypographyB>{ong.address}</CustomTypographyB>
            </ContactItem>
          </ContactItemDiv>
        ))}
        <PaginationButton onClick={handleNextPage} disabled={page >= (totalDocuments / 3)}>
          <FaArrowRight size={20} />
        </PaginationButton>
      </ContactInfo>
    </PageDiv>
  )
}
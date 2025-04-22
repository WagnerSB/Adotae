import React, { useEffect, useState } from 'react';
import Heading from "../utils/Heading";
import styled from "styled-components";
import { theme } from "../utils/theme";
import { FaInstagram,  FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { PaginationButton } from '../utils/Button';

const CustomTypography = styled.p`
  font-size: ${theme.sizes.paragraph};
  margin-top: ${theme.sizes.xsmall};
`;

const PageDiv = styled.div`
  background-color: ${theme.colors.onPrimaryContainer};
  padding-left: 2rem;
  padding-right: 2rem;
  padding-top: 2rem;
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
  margin-top: 0.5rem;
  margin-left: 1rem;
  margin-right: 1rem;
  margin-bottom: 1rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  min-height: 3rem;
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
    <PageDiv>
      <Heading color="primary" margin="none">Você sabia que a Adote um Pet aceita doações?</Heading>
      <CustomTypography style={{ textAlign: "justify" }}>Se você deseja fazer a diferença na vida de animais que aguardam um
       lar, existem várias formas de contribuir com o Adote um Pet e as ONGs parceiras. Sua ajuda é fundamental para garantir
        que esses pets tenham os cuidados necessários enquanto esperam por uma família. Se preferir, você também pode 
        contribuir financeiramente para ajudar nas despesas com alimentação, vacinas, castrações e outros cuidados 
        veterinários. Cada contribuição, por menor que seja, faz toda a diferença! Juntos, podemos proporcionar mais 
        conforto e dignidade para esses animais enquanto eles aguardam por uma adoção responsável.</CustomTypography>
      <Heading size='xmedium' color="primary" margin="none" style={{ marginTop: "1.5rem"}}>O que posso doar?</Heading>
      <CustomList>
        <li>Ração, sachês e petiscos</li>
        <li>Roupas para cachorros e gatos</li>
        <li>Camas e cobertores</li>
        <li>Comedouros e Bebedouros</li>
        <li>Brinquedos</li>
        <li>Quantias em dinheiro (PIX ou transferência)</li>
      </CustomList>
      <Heading size="medium" color="primary" margin="none" style={{ marginTop: 15}}>Para fazer qualquer doação, entre em contato com as ONGs parceiras!</Heading>
      <CustomTypography style={{paddingBottom:"1.5rem"}}>Por questões de segurança, chaves PIX e informações para transferência bancária não serão disponibilizadas em nosso site.</CustomTypography>
      <ContactInfo>
        <PaginationButton onClick={handlePreviousPage} disabled={page === 1}>
          <FaArrowLeft size={20} />
        </PaginationButton>
        {ongsInfo.map((ong, index) => (
          <ContactItemDiv key={index}>
            <OngName>{ong.name}</OngName>
            <ContactItem>
              <FaInstagram size={25} color={theme.colors.primary} style={{ marginRight: 2}} />
              <CustomTypographyB>{ong.instagram}</CustomTypographyB>
            </ContactItem>
            <ContactItem>
              <FaWhatsapp size={25} color="green" style={{ marginRight: 2}} />
              <CustomTypographyB>{ong.phone}</CustomTypographyB>
            </ContactItem>
            <ContactItem>
              <FaEnvelope size={25} color={theme.colors.primary} style={{ marginRight: 2}} />
              <CustomTypographyB>{ong.email}</CustomTypographyB>
            </ContactItem>
            <ContactItem>
              <FaMapMarkerAlt size={25} color={theme.colors.primary} style={{ marginRight: 2}} />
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
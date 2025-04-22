import React, { useEffect, useState } from 'react'
import Heading from "../utils/Heading";
import styled from "styled-components";
import { theme } from "../utils/theme";
import { FaInstagram, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { PaginationButton } from '../utils/Button';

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
  align-items: center;
  margin: 0.5rem;
`;
  
const ContactItem = styled.div`
display: flex;
align-items: center;
`;

const CustomTypographyB = styled.p`
font-size: ${theme.sizes.small};
margin: 0.4rem;
margin-right: 1.2rem;
`;

const OngName = styled.p`
  font-size: ${theme.sizes.paragraph};
  color: ${theme.colors.onPrimary};
  font-weight: bold;
  margin: 0.4rem 0;
`;

export default function quemSomos() {
  const [ongsInfo, setOngsInfo] = useState([{ "name": "", "phone": "", "email": "", "instagram": "" }]);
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
      <Heading color="primary" margin="none">Quem Somos?</Heading>
      <CustomTypography style={{ textAlign: "justify"}}>O Adote um Pet é um projeto criado em 2024 dentro da disciplina Práticas Curriculares em Sociedade do IFSul – Campus Passo Fundo. Nosso propósito é apoiar ONGs e protetores de animais no processo de adoção, oferecendo uma plataforma centralizada para divulgar pets que aguardam um novo lar.
      Sabemos que encontrar um animal para adoção pode ser um desafio tanto para quem busca um companheiro quanto para quem trabalha no resgate e cuidado desses animais. Por isso, desenvolvemos este site para reunir informações de forma organizada, facilitando a conexão entre adotantes e instituições que abrigam os pets.
      Acreditamos que a tecnologia pode ser uma grande aliada na causa animal, promovendo adoções responsáveis e ajudando a transformar vidas – tanto de animais quanto de pessoas. Se você está em busca de um amigo de quatro patas ou deseja apoiar essa iniciativa, junte-se a nós nessa missão!
      </CustomTypography>
      <Heading size="medium" color="primary" margin="small">Acompanhe-nos e as nossas ONGS parceiras!</Heading>
      <ContactInfo>
      <PaginationButton onClick={handlePreviousPage} disabled={page === 1}>
          <FaArrowLeft size={20} />
        </PaginationButton>
        {ongsInfo.map((ong, index)=>(
            <ContactItemDiv key={index}>
            <OngName>{ong.name}</OngName>
            <ContactItem>
              <FaInstagram size={25} color={theme.colors.primary}/>
              <CustomTypographyB>{ong.instagram}</CustomTypographyB>
            </ContactItem>
            </ContactItemDiv>
        ))
        }
        <PaginationButton onClick={handleNextPage} disabled = {page >= (totalDocuments/3)}>
          <FaArrowRight size={20}/>
        </PaginationButton>
      </ContactInfo>
    </PageDiv>
  )
}

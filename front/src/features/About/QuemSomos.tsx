import React, { useEffect, useState } from 'react'
import Heading from "../utils/Heading";
import styled from "styled-components";
import { theme } from "../utils/theme";
import { FaInstagram, FaArrowLeft, FaArrowRight } from "react-icons/fa";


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

export default function quemSomos() {
  const [ongsInfo, setOngsInfo] = useState([{ "name": "", "phone": "", "email": "", "instagram": "" }]);
  const [page, setPage] = useState(1);
  const [totalDocuments, setTotalDocuments] = useState(0);
  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const fetchGetAllOngs = async (page) => {
    try {
      const response = await fetch(`${BASE_URL}getAllOngs?page=${page}`);
      if (response.ok) {
        const result = await response.json();
        setOngsInfo(result.documents);
        setTotalDocuments(result.total_documents);
        console.log("Docs: "+totalDocuments)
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
      <Heading color="primary" margin="none">Quem Somos?</Heading>
      <CustomTypography>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum sollicitudin pellentesque nulla sed egestas. Fusce pellentesque lacinia scelerisque. Etiam est elit, mattis in efficitur id, malesuada vel erat. Ut ac ex massa. Nulla vel tempor urna. In hac habitasse platea dictumst. Aliquam posuere nisi elit, ac dapibus lacus maximus eget. Suspendisse porttitor lorem dui, ac porttitor felis rutrum a. Nulla at neque nisl. Ut ut mollis ex Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum sollicitudin pellentesque nulla sed egestas. Fusce pellentesque lacinia scelerisque. Etiam est elit, mattis in efficitur id, malesuada vel erat. Ut ac ex massa. Nulla vel tempor urna. In hac habitasse platea dictumst. Aliquam posuere nisi elit, ac dapibus lacus maximus eget. Suspendisse porttitor lorem dui, ac porttitor felis rutrum a. Nulla at neque nisl. Ut ut mollis ex.</CustomTypography>
      <Heading size="medium" color="primary" margin="none">Acompanhe-nos e as nossas ONGS parceiras!</Heading>
      <ContactInfo>
      <PaginationButton onClick={handlePreviousPage} disabled={page === 1}>
          <FaArrowLeft size={20} />
        </PaginationButton>
        {ongsInfo.map((ong, index)=>(
            <ContactItemDiv>
            <OngName>{ong.name}</OngName>
            <ContactItem key={index}>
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

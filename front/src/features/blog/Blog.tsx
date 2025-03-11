import React, { useEffect, useState } from 'react';
import { styled } from 'styled-components';
import { theme } from '../utils/theme';
import Header from '../layout/Header';
import Heading from '../utils/Heading';

const PageDiv = styled.div`
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  color: ${theme.colors.secondary};
  max-width: 1200px;
  width: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`;

const BlogBox = styled.div`
  width: 100%;
  background-color: white;
  display: flex;
  align-items: flex-start;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: ${theme.shadows.level1};
  flex-direction: column;
  

  @media (min-width: 600px) {
    flex-direction: row;
  }
`;

const BlogImage = styled.img`
  height: 9rem;
  width: 12rem;
  object-fit: cover;
  border-radius: 6px;
  margin-right: 1rem;
`;

const BlogContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const BlogHeader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  @media (max-width: 600px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }
`;

const BlogTitleDate = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    width: 100%;
  }
`;

const BlogTitle = styled.h2`
  font-size: ${theme.sizes.medium};
  margin: 0;
  color: ${theme.colors.primary};
`;

const BlogDate = styled.p`
  font-size: ${theme.sizes.small};
  margin: 0.2rem 0;
  color: ${theme.colors.secondary};
`;

const BlogText = styled.p`
  font-size: ${theme.sizes.paragraph};
  margin: 0.2rem 0;
  color: ${theme.colors.secondary};
  display: -webkit-box;
  -webkit-line-clamp: 7;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: justify;

  @media (min-width: 600px) {
    -webkit-line-clamp: 3;
  }
`;

// Time stamp para data ex: 2024-10-15T14:37:42.105+00:00 -> 15 de outubro de 2024
function formatDate(dateString: string | Date) {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' });
}


const BlogPost = ({ image, title, date, text }) => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);


  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <BlogBox>
      {/* Renderização condicional baseada na largura para responsividade */}
      {windowWidth > 600 ? (
        <>
          <BlogImage src={image} alt={title} />
          <BlogContent>
            <Heading size="xmedium" color="primary" margin="none" style={{ textAlign: 'justify' }}>
              {title}
            </Heading>
            <BlogDate>{formatDate(date)}</BlogDate>
            <BlogText>{text}</BlogText>
          </BlogContent>
        </>
      ) : (
        <>
          <BlogHeader>
            <BlogImage src={image} alt={title} />
            <BlogTitleDate>
              <BlogTitle>{title}</BlogTitle>
              <BlogDate>{formatDate(date)}</BlogDate>
            </BlogTitleDate>
          </BlogHeader>
          <BlogText>{text}</BlogText>
        </>
      )}
    </BlogBox>
  );
};

function stripHtml(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.body.textContent || "";
}

export default function Blog() {
  const [posts, setPosts] = useState([{"title": "", "content": "", "createdAt": "", "photo": ""}]);
  const [page, setPage] = useState(1);
  const [totalDocuments, setTotalDocuments] = useState(0);
  const BASE_URL = import.meta.env.VITE_BASE_URL;
  const defaultImage = 'https://ih1.redbubble.net/image.4905811447.8675/flat,750x,075,f-pad,750x1000,f8f8f8.jpg'

  const fetchGetAllPosts = async (page) => {
    try {
      const response = await fetch(`${BASE_URL}searchBlog?page=${page}`);
      if (response.ok) {
        const result = await response.json();
        setPosts(result.documents);
        setTotalDocuments(result.total_documents);
      } else {
        console.error("Erro ao buscar as informações da ONG");
      }
    } catch (error) {
      console.error("Erro ao buscar as informações da ONG:", error);
    }
  };

  useEffect(() => {
    fetchGetAllPosts(page);
  }, [page]);

  return (
    <PageDiv>
      {posts.map((post, index)=>(
        <BlogPost 
          key={index}
          image={post.photo || defaultImage}
          title={post.title}
          date={post.createdAt}
          text={stripHtml(post.content)}
        />
      ))}
    </PageDiv>
  );
}
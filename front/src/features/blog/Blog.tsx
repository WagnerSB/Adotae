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
  height: 8rem;
  width: 20rem;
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

export default function Blog() {
  return (
    <PageDiv>
      <BlogPost
        image="data:image/jpeg;base64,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"
        title="Entendendo as emoções dos cães"
        date="2024-10-15T14:37:42.105+00:00"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer ac purus ut mauris pretium dictum ac quis velit. Suspendisse imperdiet gravida eros, id feugiat felis. Etiam tincidunt sapien id fermentum interdum. Aenean ornare nisl nibh, sit amet dignissim eros molestie et. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer ac purus ut mauris pretium dictum ac quis velit. Suspendisse imperdiet gravida eros, id feugiat felis. Etiam tincidunt sapien id fermentum interdum. Aenean ornare nisl nibh, sit amet dignissim eros molestie et."
      />
    </PageDiv>

  );
}
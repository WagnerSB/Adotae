import React, { useEffect, useState } from "react";
import { styled } from "styled-components";
import { theme } from "../utils/theme";
import Heading from "../utils/Heading";
import { PencilIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";

const BlogBox = styled.div`
  width: 100%;
  background-color: white;
  display: flex;
  align-items: flex-start;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: ${theme.shadows.level1};
  flex-direction: column;
  position: relative;

  @media (min-width: 600px) {
    flex-direction: row;
  }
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

const BlogImage = styled.img`
  height: 9rem;
  width: auto;
  aspect-ratio:1.5;
  object-fit: cover;
  border-radius: 6px;
  margin-right: 1rem;
`;

const Icon = styled(PencilIcon)`
  cursor: pointer;
  height: 1.5rem;
  width: 1.5rem;
  padding: 0.3rem;
  color: ${theme.colors.onSurfaceVariant};
  background-color: ${theme.colors.onPrimaryContainer};
  position: absolute;
  top: 10px;
  right: 10px;
  border: ${theme.borders.rounded};
  box-shadow: ${theme.shadows.level1};
`;

// Time stamp para data ex: 2024-10-15T14:37:42.105+00:00 -> 15 de outubro de 2024
function formatDate(dateString: string | Date) {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' });
}

const BlogPost = ({ id, image, title, date, text, editable = false }) => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`${id}`);
  };

  const handleViewClick = () => {
    navigate(`../blog/visualizar-postagem/${id}`);
  };

  return (
    <BlogBox onClick={handleViewClick}>
      {editable && <Icon onClick={handleEditClick} />}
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

export default BlogPost;
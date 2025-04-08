import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { theme } from '../utils/theme';
import Spinner from '../utils/Spinner';

const PostContainer = styled.div`
  padding: 2rem;
  border-radius: 10px;
  text-align: left;
  color: ${theme.colors.secondary};
  max-width: 1300px;
  width: 90%;
  margin: 0 auto;
  background-color: ${theme.colors.onPrimaryContainer};
  box-shadow: ${theme.shadows.level1};
`;

const PostImage = styled.img`
  width: 80%;
  height: auto;
  border-radius: 10px;
  margin-bottom: 1rem;
`;

const PostTitle = styled.h1`
  font-size: ${theme.sizes.medium};
  color: ${theme.colors.primary};
  margin-bottom: 1rem;
`;

const PostDate = styled.p`
  font-size: ${theme.sizes.small};
  color: ${theme.colors.secondary};
  margin-bottom: 1rem;
  text-align:right;
`;

const PostContent = styled.div`
  font-size: ${theme.sizes.paragraph};
  color: ${theme.colors.secondary};
  line-height: 1.6;

  img {
    max-width: 100%;
  }
`;

const ViewPost: React.FC = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const fetchPost = async (id) => {
    try {
      const response = await fetch(`${BASE_URL}readBlog/${id}`);
      if (response.ok) {
        const result = await response.json();
        setPost(result);
      } else {
        setError("Erro ao buscar a postagem");
      }
    } catch (error) {
      setError("Erro ao buscar a postagem:"+error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPost(id);
  }, [id]);

  if (isLoading) return <Spinner/>;
  if (error) return <p>{error}</p>;

  return (
    <PostContainer>
      {/* <PostImage src={post.photo} alt={post.title} /> */}
      <PostTitle>{post.title}</PostTitle>
      <PostContent dangerouslySetInnerHTML={{ __html: post.content }} />
      <PostDate>{new Date(post.createdAt).toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' })}</PostDate>
    </PostContainer>
  );
};

export default ViewPost;
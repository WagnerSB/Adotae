import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { theme } from '../utils/theme';
import SimplePage from '../utils/SimplePage';
import { FaPlusCircle } from 'react-icons/fa';
import BlogPost from './BlogPost';
import Pagination from '../utils/Pagination';
import Spinner from '../utils/Spinner';

const AddPostCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 12rem;
  height: 12rem;
  border-radius: 10px;
  border: 2px dashed ${theme.colors.primary};
  background-color: ${theme.colors.onPrimaryContainer};
  color: ${theme.colors.primary};
  cursor: pointer;
  transition: transform 0.3s;
  margin-top: 2rem;
  &:hover {
    transform: scale(1.05);
  }
`;

const AddPostIcon = styled(FaPlusCircle)`
  font-size: 3rem;
  margin-bottom: 0.5rem;
`;

const AddPostText = styled.p`
  font-size: 1.2rem;
  font-weight: bold;
`;

const PageDiv = styled.div`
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

const OngBlog: React.FC = () => {
  const { uuid } = useParams();
  const [posts, setPosts] = useState([{"_id": "", "photo": "", "title": "", "content": "", "createdAt": null}]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const BASE_URL = import.meta.env.VITE_BASE_URL;
  const defaultImage = 'https://ih1.redbubble.net/image.4905811447.8675/flat,750x,075,f-pad,750x1000,f8f8f8.jpg';

  const [page, setPage] = useState(() => {
    const savedPage = localStorage.getItem('blog_page');
    return savedPage ? JSON.parse(savedPage) : 1;
  });

  const [perPage, setPerPage] = useState(2)

  const [totalDocuments, setTotalDocuments] = useState(0);


  const fetchGetAllPosts = async (uuid: string | undefined, page: string | undefined) => {
    try {
      const response = await fetch(`${BASE_URL}searchBlog?ong=${uuid}&page=${page}`);
      if (response.ok) {
        const result = await response.json();
        setPosts(result.documents);
        setTotalDocuments(result.total_documents);
        setPerPage(result.per_page);
      } else {
        setError("Erro ao buscar as postagens da ONG");
      }
    } catch (error) {
      setError(`Erro ao buscar as postagens da ONG:  ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchGetAllPosts(uuid, page);
    localStorage.setItem('blog_page', JSON.stringify(page))
  }, [uuid, page]);

  if (isLoading) return <Spinner/>;
  if (error) return <p>{error}</p>;

  return (
      <PageDiv>
        <AddPostCard onClick={() => navigate(`./../novo-post`)}>
          <AddPostIcon />
          <AddPostText>Adicionar nova Postagem</AddPostText>
        </AddPostCard>
        {posts.map((post, index) => (
          <BlogPost
            key={index}
            id={post._id}
            image={post.photo || defaultImage}
            title={post.title}
            date={post.createdAt}
            text={stripHtml(post.content)}
            editable={true}
          />
        ))}
        <Pagination
          totalDocuments = {totalDocuments ?? 0}
          perPage = {perPage ?? 20}
          currentPage = {page}
          setPage = {setPage}
        />
      </PageDiv>
  );
};

function stripHtml(html: string) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.body.textContent || "";
}

export default OngBlog;
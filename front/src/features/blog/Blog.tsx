import React, { useEffect, useState } from 'react';
import { styled } from 'styled-components';
import { theme } from '../utils/theme';
import BlogPost from './BlogPost';
import Pagination from '../utils/Pagination';
import Spinner from '../utils/Spinner';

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

function stripHtml(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.body.textContent || "";
}

export default function Blog() {
  const [posts, setPosts] = useState([{"_id": "", "title": "", "content": "", "createdAt": "", "photo": ""}]);

  const [totalDocuments, setTotalDocuments] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const BASE_URL = import.meta.env.VITE_BASE_URL;
  const defaultImage = 'https://ih1.redbubble.net/image.4905811447.8675/flat,750x,075,f-pad,750x1000,f8f8f8.jpg'

  const [page, setPage] = useState(() => {
    const savedPage = localStorage.getItem('blog_page');
    return savedPage ? JSON.parse(savedPage) : 1;
  });

  const [perPage, setPerPage] = useState(2)

  const fetchGetAllPosts = async (page) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${BASE_URL}searchBlog?page=${page}`);
      if (response.ok) {
        const result = await response.json();
        setPosts(result.documents);
        setTotalDocuments(result.total_documents);
        setPerPage(result.per_page);
      } else {
        console.error("Erro ao buscar as informações da ONG");
      }
    } catch (error) {
      console.error("Erro ao buscar as informações da ONG:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchGetAllPosts(page);
    localStorage.setItem('blog_page', JSON.stringify(page))
  }, [page]);

  return (
    <PageDiv>
      {!isLoading ? (
      posts.map((post, index)=>(
        <BlogPost 
          key={index}
          id = {post._id}
          image={post.photo || defaultImage}
          title={post.title}
          date={post.createdAt}
          text={stripHtml(post.content)}
        />
      ))
      
      ) : (
        <Spinner/>
      )}
      <Pagination
        totalDocuments = {totalDocuments ?? 0}
        perPage = {perPage ?? 20}
        currentPage = {page}
        setPage = {setPage}
      />
    </PageDiv>
  );
}
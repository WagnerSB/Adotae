import styled from 'styled-components';
import { theme } from './theme';
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import React from 'react';

const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding-bottom: 20px;
  padding-top: 10px;
`;

const PaginationList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  background: #fff;
  padding: 8px;
  border-radius: 50px;
  box-shadow: 0px 10px 15px rgba(0, 0, 0, 0.1);
  list-style: none;
`;

const PaginationItem = styled.li`
  color:  ${theme.colors.primary};
  list-style: none;
  line-height: 45px;
  text-align: center;
  font-size: 18px;
  font-weight: 500;
  cursor: pointer;
  user-select: none;
  transition: all 0.3s ease;
  margin: 0 3px;
  border-radius: 50px;
  display: flex;
  align-items: center;
  justify-content: center;

  &.numb {
    height: 45px;
    width: 45px;
    line-height: 45px;
    border-radius: 50px;

    @media (max-width: 600px) {
    margin-top:5px;
      height: 35px;
      width: 35px;
      line-height: 35px;
    }
  }

  &.dots {
    font-size: 22px;
    cursor: default;

    @media (max-width: 600px) {
      font-size: 18px;
    }
    }

  &.dots&:hover {
    background-color: #fff;
    color: ${theme.colors.primary};
    }

  &.btn {
    padding: 0 15px;height: 45px;
    width: 45px;
    line-height: 45px;
    border-radius: 50px;
    padding: 1px 0;
    display: flex;
    align-items: center;
    justify-content: center;

    @media (max-width: 600px) {
    margin-top: 4px;
      height: 35px;
      width: 35px;
      line-height: 35px;
    }
  }
    &.btn.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &.active,
  &:hover {
    color: #fff;
    background-color: ${theme.colors.primary};
  }
`;
interface PaginationProps {
  totalDocuments: number;
  perPage: number;
  currentPage: number;
  setPage: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ totalDocuments, perPage, currentPage, setPage }) => {
  const totalPages: number = Math.ceil(totalDocuments / perPage);
  const handlePageChange = (pg: string | number) => {
    if (pg === '+') {
      setPage(Math.min(currentPage + 1, totalPages));
    }
    else if (pg === '-') {
      setPage(Math.max(currentPage - 1, 1));
    } else {
      setPage(Number(pg));
    }
  }

  const createPagination = () => {
    let liTag = [];
    let active;
    let beforePage = Math.max(currentPage - 1, 1);
    let afterPage = Math.min(currentPage + 1, totalPages);

    liTag.push(
      <PaginationItem key="prev" className={`btn ${currentPage <= 1 ? 'disabled' : ''}`} onClick={() => handlePageChange('-')}>
        <FaArrowLeft />
      </PaginationItem>
    );

    if (currentPage > 2) {
      liTag.push(
        <PaginationItem key="first" className="numb first" onClick={() => handlePageChange(1)}>
          1
        </PaginationItem>
      );
      if (currentPage > 3) {
        liTag.push(<PaginationItem key="dots-start" className="dots">...</PaginationItem>);
      }
    }

    for (let plength = beforePage; plength <= afterPage; plength++) {
      active = currentPage === plength ? "active" : "";
      liTag.push(
        <PaginationItem key={plength} className={`numb ${active}`} onClick={() => handlePageChange(plength)}>
          {plength}
        </PaginationItem>
      );
    }

    if (currentPage < totalPages - 1) {
      if (currentPage < totalPages - 2) {
        liTag.push(<PaginationItem key="dots-end" className="dots">...</PaginationItem>);
      }
      liTag.push(
        <PaginationItem key="last" className="numb last" onClick={() => handlePageChange(totalPages)}>
          {totalPages}
        </PaginationItem>
      );
    }

    liTag.push(
      <PaginationItem key="next" className={`btn ${currentPage >= totalPages ? 'disabled' : ''}`} onClick={() => handlePageChange('+')}>
        <FaArrowRight />
      </PaginationItem>
    );

    return liTag;
  };

  return (
    <PaginationContainer>
      <PaginationList>{createPagination()}</PaginationList>
    </PaginationContainer>
  );
}


export default Pagination;
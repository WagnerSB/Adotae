import styled from 'styled-components';
import { theme } from './theme';
import { FaArrowRight } from 'react-icons/fa';

const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  margin-top: 20px;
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
  padding: 0 20px;
  border-radius: 50px;

  &.numb {
    height: 45px;
    width: 45px;
    line-height: 45px;
    border-radius: 50px;
  }

  &.dots {
    font-size: 22px;
    cursor: default;
  }

  &.btn {
    padding: 0 20px;
    border-radius: 50px;
  }

  &.active,
  &:hover {
    color: #fff;
    background-color: ${theme.colors.primary};
  }
`;

const Pagination = () => {
    return (
        <PaginationContainer>
          <PaginationList>
            <PaginationItem className="btn">Anterior</PaginationItem>
            <PaginationItem className="numb first">1</PaginationItem>
            <PaginationItem className="dots">...</PaginationItem>
            <PaginationItem className="numb">3</PaginationItem>
            <PaginationItem className="numb">4</PaginationItem>
            <PaginationItem className="numb active">5</PaginationItem>
            <PaginationItem className="numb">6</PaginationItem>
            <PaginationItem className="numb">7</PaginationItem>
            <PaginationItem className="dots">...</PaginationItem>
            <PaginationItem className="numb last">8</PaginationItem>
            <PaginationItem className="btn" >Próximo</PaginationItem>
          </PaginationList>
        </PaginationContainer>
      );

}


export default Pagination;
import React from "react";
import { PetModel } from "../../models/pet.model";
import {
  PetCard,
  PetCardGender,
  PetCardImage,
  PetCardInfo,
  PetCardName,
} from "./PetComponents";
import { capitalizeWords } from './PetInfo';
import { PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import styled from "styled-components";
import { theme } from "../utils/theme";
import { useNavigate } from "react-router-dom";

interface PetCardProps {
  pet: PetModel;
  editable?: boolean;
}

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
  &:hover {
    transform: scale(1.1);
  }
`;

const DeleteIcon = styled(TrashIcon)`
  cursor: pointer;
  height: 1.5rem;
  width: 1.5rem;
  padding: 0.3rem;
  color: ${theme.colors.error};
  position: absolute;
  top: 10px;
  left: 10px;
  border: ${theme.borders.rounded};
  background-color: ${theme.colors.onPrimaryContainer};
  border-color:  ${theme.colors.error};
  &:hover {
    transform: scale(1.1);
  }
  `;

const AdotadoBadge = styled.div`
  position: absolute;
  top: 185px;
  background-color: rgba(227, 187, 57, 0.8);
  color: white;
  padding: 0.5rem 0;
  text-align: center;
  width: 100%;
  font-weight: bold;
`;

export const Pet: React.FC<PetCardProps> = ({ pet, editable = false }) => {
  const navigate = useNavigate();
  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const handleCardClick = () => {
    navigate(`../${pet._id}/pet`);
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`${pet._id}/pet`);
  };

  const handleDeleteClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const confirmDelete = window.confirm("Tem certeza que deseja excluir este PET? Essa ação não poderá ser desfeita!");
    if (confirmDelete) {
      try {
        const user = localStorage.getItem('user');
        const parsedUser = JSON.parse(user || "");
        const token = parsedUser.token;

        const response = await fetch(`${BASE_URL}delete/${pet._id}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            'x-access-token': token
          }
        });

        if (response.ok) {
          navigate(0);
        } else {
          console.error('Erro ao excluir a postagem');
        }

      } catch (error) {
        console.error('Erro ao excluir a postagem: ', error);
      }
    }
  };

  return (
    <PetCard onClick={handleCardClick}>
      <PetCardImage
        src={
          pet.fotos && pet.fotos.length > 0 && pet.fotos[0] != null
          ? `${pet.fotos[0]}`
          : "https://ih1.redbubble.net/image.4905811447.8675/flat,750x,075,f-pad,750x1000,f8f8f8.jpg"
        }
        alt={pet.nome}
        />
      {editable && <Icon onClick={handleEditClick} />}
      {editable && <DeleteIcon onClick={handleDeleteClick} />}
        {pet.dataAdocao && <AdotadoBadge>Adotado</AdotadoBadge>}
      <PetCardInfo>
        <PetCardName>{capitalizeWords(pet?.nome)}</PetCardName>
        <PetCardGender>{capitalizeWords(pet?.sexo)}</PetCardGender>
      </PetCardInfo>
    </PetCard>
  );
};
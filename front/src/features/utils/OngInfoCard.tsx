import React from 'react';
import { styled } from 'styled-components';
import { theme } from './theme';

const OngBox = styled.div`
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

const InfoSection = styled.div`
  flex: 1;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const VerifyButton = styled.button`
  background-color: ${theme.colors.primary || 'green'};
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  border-radius: 4px;
  cursor: pointer;
  align-self: flex-start;
  margin-top: 1rem;

  @media (min-width: 600px) {
    margin-top: 0;
  }

  &:hover {
    background-color: #2e7d32;
  }
`;

const DeleteButton = styled.button`
  background-color: ${theme.colors.error || 'red'};
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  border-radius: 4px;
  cursor: pointer;
  align-self: flex-start;
  margin-top: 1rem;

  @media (min-width: 600px) {
    margin-top: 0;
  }

  &:hover {
    background-color: ${theme.colors.errorHover || "#FF362B"};
  }
`;


const OngInfoCard = ({ ong, verificarOng, reprovarOng }) => {
    if (!ong) return <h1>Não há ONGs aguardando aprovação no momento</h1>;

    return (
        <OngBox>
            <InfoSection>
                <h2>{ong.ong_name}</h2>
                <p><strong>Responsável:</strong> {ong.responsavel}</p>
                <p><strong>Endereço:</strong> {ong.address}</p>
                <p><strong>CEP:</strong> {ong.cep}</p>
                <p><strong>CNPJ:</strong> {ong.cnpj}</p>
                <p><strong>Email:</strong> {ong.email}</p>
                <p><strong>Telefone:</strong> {ong.phone}</p>
                {ong.instagram && <p><strong>Instagram:</strong> {ong.instagram}</p>}
                {ong.website && <p><strong>Website:</strong> {ong.website}</p>}
                <div >
                    <VerifyButton style={{marginRight: "3rem"}}  onClick={() => verificarOng(ong._id)}>
                        Verificar ONG
                    </VerifyButton>
                    <DeleteButton onClick={() => reprovarOng(ong._id)}>
                        Reprovar ONG
                    </DeleteButton>
                </div>
            </InfoSection>
        </OngBox>
    );
};


export default OngInfoCard;

import React, { useState, useEffect } from "react";
import { PetCardImage } from "./PetComponents";
import { useParams, useNavigate } from "react-router-dom";
import Heading from "../utils/Heading";
import styled from "styled-components";
import { theme } from "../utils/theme";
import { useFindPetByUuuid } from "../../hooks/usePet";
import { MapPinIcon, HomeIcon } from "@heroicons/react/24/outline";
import ContactModal from "./ContactModal";
import PetCardSkeleton from "../utils/CardSkeleton";
import Spinner from "../utils/Spinner";
import PetImageInfoSkeleton from "../utils/PetImageInfoSkeleton";
import PetInfoSkeleton from "../utils/PetInfoSkeleton";

const Main = styled.div`
  @media (min-width: 768px) {
    display: grid;
  }
  grid-template-columns: 40% 60%;
  grid-auto-flow: column;
  height: 100%;
  width: 100%;
  padding: 2%;
  column-gap: 3rem;
  box-sizing: border-box;

  @media (max-width: 768px) {
    /* Adjust breakpoint as needed */
    grid-template-columns: 1fr; /* Single column */
    grid-auto-flow: row; /* Optional for clarity */
  }
`;

const StyledSimplePage = styled.div`
  background-color: ${theme.colors.onPrimaryContainer};
  width: 90%;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: left;
  justify-content: center;
  border-radius: 10px;
  box-shadow: ${(props) => theme.shadows.level1};
`;

const CustomTypography = styled.p`
  font-size: ${theme.sizes.paragraph};
  padding-right: ${theme.sizes.header};
  width: 100%;
  word-wrap: break-word;
  overflow-wrap: break-word;
  box-sizing: border-box;
`;


const CustomImages = styled.img`
  width: 5rem;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 10px;
  &:hover {
    cursor: pointer;
  }
`;

const OtherImages = styled.div`
  margin-top: 0.2rem;
  display: flex;
  gap: 0.4rem;
  box-sizing: border-box;
  flex-wrap: wrap;
  width: 100%;
`;

const InfoDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: left;
  align-items: baseline;
  box-sizing: content-box;

  @media (max-width: 768px) {
    margin-top: 2rem;
  }
`;

const LocationDiv = styled.div`
  margin-top: ${theme.sizes.xsmall};
  display: flex;
  align-items: center;
`;

const OngDiv = styled.div`
  display: flex;
  align-items: center;
  margin-top: ${theme.sizes.xsmall};
`;

const TagsDiv = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0;
`;

const Tag = styled.span`
  background-color: ${theme.colors.background};
  color: ${theme.colors.primary};
  padding: 0.5rem 1rem;
  border-radius: 5px;
  font-size: ${theme.sizes.small};
`;

const Modal = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== "show",
}) <{ show: boolean }>`
  display: ${(props) => (props.show ? "flex" : "none")};
  position: fixed;
  z-index: 1;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  overflow: auto;
  background-color: rgba(0, 0, 0, 0.8);
  justify-content: center;
  align-items: center;
`;

const ModalContent = styled.img`
  margin: auto;
  display: block;
  max-width: 80%;
  max-height: 80%;
`;

const CloseButton = styled.span`
  position: absolute;
  top: 20px;
  right: 35px;
  color: #fff;
  font-size: 40px;
  font-weight: bold;
  &:hover,
  &:focus {
    color: #bbb;
    text-decoration: none;
    cursor: pointer;
  }
`;

const NavButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  font-size: 2rem;
  padding: 1rem;
  cursor: pointer;
  z-index: 2;
  &:hover {
    background-color: rgba(0, 0, 0, 0.8);
  }
`;

const PrevButton = styled(NavButton)`
  left: 10px;
`;

const NextButton = styled(NavButton)`
  right: 10px;
`;

const CustomButton = styled.button`
  background-color: ${theme.colors.primary};
  color: ${theme.colors.onPrimaryContainer};
  font-weight: bold;
  padding: 0.7rem 1rem;
  border: none;
  border-radius: 8px;
  font-size: ${theme.sizes.paragraph};
  cursor: pointer;
  width: 92%;
  margin-top: 1.6rem;

  &:hover {
    background-color: ${theme.colors.primaryContainer};
  }
  &:active {
    background-color: ${theme.colors.primary};
    transform: scale(0.98);
    transition: transform 0.3s ease;
  }
`;

export default function PetInfo() {
  const { uuid } = useParams();
  const [pet, setPet] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [modalImageIndex, setModalImageIndex] = useState(0);
  const [ongInfo, setOngInfo] = useState({ "_id": "", "name": "", "phone": "", "email": "", "instagram": "" });
  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const navigate = useNavigate();

  useEffect(() => {
    const fetchPetData = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`${BASE_URL}read/${uuid}`);

        if (response.ok) {
          const data = await response.json();
          setPet(data);
        } else {
          console.error("Erro ao buscar os dados do pet");
        }
      } catch (error) {
        console.error("Erro ao buscar os dados do pet:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (uuid) {
      fetchPetData();
    }
  }, [uuid]);

  useEffect(() => {
    const fetchOngInfo = async () => {
      if (pet?.ONG) {
        try {
          const response = await fetch(`${BASE_URL}getOngInfo/${pet.ONG}`);
          if (response.ok) {
            const result = await response.json();
            setOngInfo(result);
          } else {
            console.error("Erro ao buscar as informações da ONG");
          }
        } catch (error) {
          console.error("Erro ao buscar as informações da ONG:", error);
        }
      }
    };

    if (pet) {
      fetchOngInfo();
    }
  }, [pet]);

  const openModal = (index: number) => {
    setModalImageIndex(index);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalImageIndex(0);
  };

  const openContactModal = () => {
    setShowContactModal(true);
  };

  const closeContactModal = () => {
    setShowContactModal(false);
  };

  const nextImage = () => {
    setModalImageIndex((prevIndex) => (prevIndex + 1) % (pet?.fotos?.length || 1));
  };

  const prevImage = () => {
    setModalImageIndex((prevIndex) => (prevIndex - 1 + (pet?.fotos?.length || 1)) % (pet?.fotos?.length || 1));
  };

  const defaultImage = "https://ih1.redbubble.net/image.4905811447.8675/flat,750x,075,f-pad,750x1000,f8f8f8.jpg";

  const getImageSrc = (index: number) => {
    if (pet?.fotos && pet?.fotos.length > 0) {
      return pet.fotos[index];
    }
    return defaultImage;
  };

  return (
    <StyledSimplePage>
      <Main>
        <div style={{ boxSizing: "border-box" }}>
          {isLoading ? (
            <PetImageInfoSkeleton />
          ) : (
            <>
              <PetCardImage
                src={getImageSrc(0)}
                alt={"Imagem do animal"}
                isInfo={true}
                onClick={() => openModal(0)}
              ></PetCardImage>
              {pet?.fotos && pet?.fotos.length > 1 && (
                <OtherImages>
                  {pet?.fotos.slice(1).map((foto, index) => (
                    <CustomImages
                      key={index}
                      src={foto}
                      alt={"Imagem secundária do animal"}
                      onClick={() => openModal(index + 1)}
                    ></CustomImages>
                  ))}
                </OtherImages>
              )}
            </>
          )}
        </div>

        {isLoading ? (
          <PetInfoSkeleton />
        ) : (
          <InfoDiv>
            <Heading color="primary" margin="none">
              {capitalizeWords(pet?.nome || "")}
            </Heading>
            <Heading variant="h6" color="secondary" margin="xsmall">
              {capitalizeWords(pet?.especie || "") +
                " | " +
                capitalizeWords(pet?.sexo || "") +
                " | " +
                capitalizeWords(pet?.porte || "")}
            </Heading>
            <LocationDiv>
              <MapPinIcon height={20} width={20} color={theme.colors.subYellow} style={{ marginRight: "0.5rem" }} />
              <CustomTypography>{capitalizeWords(pet?.local || "")}</CustomTypography>
            </LocationDiv>
            <OngDiv onClick={() => navigate(`/view-profile/${ongInfo._id}`)} style={{ cursor: "pointer" }}>
              <HomeIcon height={20} width={20} color={theme.colors.subYellow} style={{ marginRight: "0.5rem" }} />
              <CustomTypography>{ongInfo.name}</CustomTypography>
            </OngDiv>
            <Heading variant="h6" color="primary">
              História de {capitalizeWords(pet?.nome || "")}
            </Heading>
            <CustomTypography style={{ paddingRight: "1rem" }}>{pet?.descricao}</CustomTypography>
            <TagsDiv style={{ width: "96%" }}>
              {pet?.tags?.map((tag, index) => (
                <Tag key={index}>{tag}</Tag>
              ))}
            </TagsDiv>
            <CustomButton style={{ width: "96%" }} onClick={openContactModal}>Quero Adotar</CustomButton>
          </InfoDiv>
        )}
      </Main>

      {showModal && (
        <Modal show={showModal} onClick={closeModal}>
          <CloseButton onClick={closeModal}>&times;</CloseButton>
          <PrevButton onClick={(e) => { e.stopPropagation(); prevImage(); }}>&#10094;</PrevButton>
          <ModalContent src={getImageSrc(modalImageIndex)} alt="Imagem do animal ampliada" />
          <NextButton onClick={(e) => { e.stopPropagation(); nextImage(); }}>&#10095;</NextButton>
        </Modal>
      )}
      <ContactModal
        show={showContactModal}
        onClose={closeContactModal}
        ongName={ongInfo.name}
        whatsapp={ongInfo.phone}
        instagram={ongInfo.instagram}
        email={ongInfo.email}
      />
    </StyledSimplePage>
  );
}

export function capitalizeWords(text: string) {
  if (!text) return text;
  if (typeof text !== 'string') return ''; // Retorna uma string vazia se o argumento não for uma string
  return text
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}
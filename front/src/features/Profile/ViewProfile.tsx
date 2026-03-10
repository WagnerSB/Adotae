import { useEffect, useState } from "react";
import styled from "styled-components";
import { InputLabel } from "../utils/InputLabel";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { theme } from "../utils/theme";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { PetGrid } from "../pets/PetComponents";
import { useFindPetsByOng } from "../../hooks/usePet";
import { Pet } from "../pets/Pet";

import Pagination from '../utils/Pagination';
import Spinner from '../utils/Spinner';
import SimplePage from "../utils/SimplePage";

const CustomTypography = styled.p`
font-size: ${theme.sizes.paragraph};
margin: ${theme.sizes.small};
`;

function ViewProfile() {

    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        nomeONG: "",
        nomeResponsavel: "",
        cep: "",
        endereco: "",
        telefone: "",
        instagram: "",
    });

    const { uuid } = useParams();
    const [page, setPage] = useState(1);
    const { data: { documents: pets = [], page: pg, per_page, total_documents } = {}, isLoading, error } = useFindPetsByOng(uuid || "", page);
    const paginationInfo = { page: pg, per_page, total_documents };


    useEffect(() => {
        const fetchData = async () => {
            const user = localStorage.getItem("user");
            const parsedUser = JSON.parse(user);
            const token = user ? JSON.parse(user).token : null;

            const BASE_URL = import.meta.env.VITE_BASE_URL;
            
            try {
                const response = await fetch(`${BASE_URL}get_ong_by_id/${uuid}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                if (!response.ok) throw new Error("Erro ao buscar dados");

                const data = await response.json();

                setFormData({
                    nomeONG: data.ong_name || "",
                    nomeResponsavel: data.responsavel || "",
                    cep: data.cep || "",
                    endereco: data.address || "",
                    telefone: data.phone || "",
                    instagram: data.instagram || "",
                });
            } catch (error) {
                console.error("Erro ao buscar dados:", error);
                setErrorMessage("Erro ao buscar dados da ONG.");
            }
        };

        fetchData();
    }, []);

    return (
        <SimplePage title={`Perfil da ONG${formData.nomeONG ? ` ${formData.nomeONG}` : ""}`} style={{ flexDirection: 'column', padding: '2% 3% 4% 3%' }}>
            <div style={{'display': 'grid', 'gridTemplateColumns' : 'repeat(3, 1fr)'}}>
                <div>
                    <InputLabel>Responsável:</InputLabel>
                    <CustomTypography>
                        {formData.nomeResponsavel || "Não informado"}
                    </CustomTypography>
                </div>

                <div>
                    <InputLabel>Telefone:</InputLabel>
                    <CustomTypography onClick={()=> {if (formData.telefone){ window.open(`https://wa.me/${formData.telefone}`)}}} style={{cursor: "pointer"}}>
                        {formData.telefone || "Não informado"}
                    </CustomTypography>
                </div>

                <div>
                    <InputLabel>Instagram:</InputLabel>
                    <CustomTypography onClick={()=> {if (formData.instagram){ window.open(`https://www.instagram.com/${formData.instagram}`)}}} style={{cursor: "pointer"}}>
                        <FaInstagram size={25} color={theme.colors.primary}/> {formData.instagram || "Não informado"}
                    </CustomTypography>
                </div>
            </div>
            
            <PetGrid>
                    {isLoading ? (<Spinner />) : (
                      pets?.map((pet) => (
                        <div key={pet._id}>
                          <Pet pet={pet} editable={false} />
                        </div>
                      )))}
                  </PetGrid>
            
                  <Pagination
                    totalDocuments={paginationInfo.total_documents ?? 0}
                    perPage={paginationInfo.per_page ?? 20}
                    currentPage={page}
                    setPage={setPage}
                  />

        </SimplePage>
    )
}

export default ViewProfile

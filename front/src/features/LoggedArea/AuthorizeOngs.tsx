import { useEffect, useState } from "react";
import { getUnverifiedOngs, verifyOng, disapproveOng } from "../../api/ongApi";
import OngInfoCard from "../utils/OngInfoCard";
import styled from "styled-components";
import { theme } from "../utils/theme";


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


export default function AuthorizeOngs() {
    const [unverifiedOngs, setUnverifiedOngs] = useState([]);

    const fetchUnverifiedOngs = async () => {
        const response = await getUnverifiedOngs();
        setUnverifiedOngs(response);
    }

    const verificarOng = async (uuid) => {
        const confirmacao = window.confirm("Tem certeza que deseja verificar esta ONG?");

        if (confirmacao) {
            try {
                const response = await verifyOng(uuid);
                if (response.ok) {
                    alert("ONG autorizada com sucesso!");
                    setUnverifiedOngs(prev => prev.filter(ong => ong.uuid !== uuid));
                }
            } catch (error) {
                alert("Erro ao verificar ONG.");
                console.error(error);
            }
        }
    }

    const reprovarOng = async (uuid) => {
        const confirmacao = window.confirm("Tem certeza que deseja REPROVAR esta ONG? Essa ação não poderá ser desfeita");

        if (confirmacao) {
            try {
                const response = await disapproveOng(uuid);
                if (response.ok) {
                    alert("ONG reprovada com sucesso!");
                    setUnverifiedOngs(prev => prev.filter(ong => ong.uuid !== uuid));
                }
            } catch (error) {
                alert("Erro ao reprovar ONG.");
                console.error(error);
            }
        }
    }

    useEffect(() => {
        fetchUnverifiedOngs();
    }, [unverifiedOngs]);

    return (
        <PageDiv>
            {(unverifiedOngs && unverifiedOngs.length > 0) ? (unverifiedOngs.map((ong) => (
                <OngInfoCard key={ong._id} ong={ong} verificarOng={verificarOng} reprovarOng={reprovarOng} />
            ))) : (
                <h1>Não há ONGs aguardando aprovação no momento</h1>
            )}

        </PageDiv>
    );
}

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const VerifyToken: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();

  const isTokenExpired = (token: string): boolean => {
    try {
      const [, payloadBase64] = token.split('.');
      const payload = JSON.parse(atob(payloadBase64));
      const currentTime = Math.floor(Date.now() / 1000);
      return payload.exp && currentTime > payload.exp;
    } catch (error) {
      console.error('Erro ao decodificar token:', error);
      return true; // Considera como expirado se der erro
    }
  };

  useEffect(() => {
    const verifyAuthToken = () => {
      const user = localStorage.getItem('user');

      if (!user) {
        alert('Você não está logado! Redirecionando para o login...');
        navigate('/signin');
        return;
      }

      try {
        const parsedUser = JSON.parse(user);
        const token = parsedUser.token;

        if (!token || token && isTokenExpired(token)) {
          alert('Token expirado ou inválido! Redirecionando para o login...');
          localStorage.removeItem('user');
          navigate('/signin');
        }
      } catch (error) {
        console.error('Erro ao verificar token:', error);
        alert('Erro de autenticação! Redirecionando para o login...');
        localStorage.removeItem('user');
        navigate('/signin');
      }
    };

    verifyAuthToken();
  }, [navigate]);

  return <>{children}</>;
};

export default VerifyToken;

// src/components/VerifyToken.tsx
import React, { useEffect, useState } from 'react';
import { replace, useNavigate } from 'react-router-dom';

const VerifyToken: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const verifyAuthToken = () => {
      const user = localStorage.getItem('user');
      

      if (!user) {
        alert('Você não está logado! Redirecionando para o login...');
        navigate('/signin');
        return;
      }

      const parsedUser = JSON.parse(user);
      const token = parsedUser.token;

      if (!token) {
        alert('Token expirado ou inválido! Redirecionando para o login...');
        navigate('/signIn');
      }
    };

    verifyAuthToken();
  }, [navigate]);

  return <>{children}</>;
};

export default VerifyToken;

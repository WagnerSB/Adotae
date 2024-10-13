import React from 'react'
import SimplePage from '../utils/SimplePage'
import Typography from '../utils/Typography'
import styled from 'styled-components'
import Card from '../utils/Card'
import { PlusCircleIcon } from '@heroicons/react/24/outline'
import { theme } from '../utils/theme'
import { PencilIcon } from '@heroicons/react/24/outline'
import { useNavigate } from 'react-router-dom'

const StyledSection = styled.section`
    margin: 3rem 0;
`

interface cardLabel{
    label: string,
    icon: React.ReactNode
}

function CardLabel({label, icon, ...props } :cardLabel) {
  return (
    <Card color="background" {...props}>
      <Typography color="text" size="medium">
        {label}
      </Typography>
      {icon}
    </Card>
  );
}



export default function Main() {
    const navigate = useNavigate()
  return (
    <SimplePage title="Administração" >
      <StyledSection>
        <Typography
          color="primary"
          size="large"
          isTitle={true}
          font="secondary"
        >
          Pets
        </Typography>
        <CardLabel
          label="Adicionar Pet"
          icon={<PlusCircleIcon height={theme.sizes.xxlarge}
          />}
          onClick={()=> navigate('novo-pet')}
                  
        />
        <CardLabel
          label="Editar Pets"
          icon={<PencilIcon height={theme.sizes.large} />}
        />
      </StyledSection>
      <Typography color="primary" size="large" isTitle={true} font="secondary">
        Blog
      </Typography>
      <CardLabel
        label="Nova postagem"
        icon={<PlusCircleIcon height={theme.sizes.xxlarge} />}
      />
      <CardLabel
        label="Editar postagens"
        icon={<PencilIcon height={theme.sizes.large} />}
      />
    </SimplePage>
  );
}

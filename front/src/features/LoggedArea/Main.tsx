import React from 'react'
import SimplePage from '../utils/SimplePage'
import Typography from '../utils/Typography'
import styled from 'styled-components'
import Card from '../utils/Card'
import { PlusCircleIcon } from '@heroicons/react/24/outline'
import { theme } from '../utils/theme'
import { PencilIcon } from '@heroicons/react/24/outline'
import { useNavigate } from 'react-router-dom'
import Heading from '../utils/Heading'

const StyledSection = styled.section`
    margin: 3rem 0;
`

interface cardLabel{
    label: string,
    icon: React.ReactNode
}

function CardLabel({label, icon, ...props } :cardLabel) {
  return (
    <Card color="onPrimaryContainer" {...props}>
      <Typography color="onSurface" size="medium">
        {label}
      </Typography>
      {icon}
    </Card>
  );
}



export default function Main() {
    const navigate = useNavigate()
  return (
    <SimplePage title="Administração">
      <StyledSection>
        <Heading variant="h3" color="onPrimary" font="secondary">
          Pets
        </Heading>
        <CardLabel
          label="Adicionar Pet"
          icon={
            <PlusCircleIcon
              height={theme.sizes.xxlarge}
              color={theme.colors.onSurface}
            />
          }
          onClick={() => navigate("novo-pet")}
        />
        <CardLabel
          label="Editar Pets"
          icon={
            <PencilIcon
              height={theme.sizes.large}
              color={theme.colors.onSurface}
            />
          }
          onClick={() => navigate("editar-pet")}
        />
      </StyledSection>

      <Heading variant="h3" color="onPrimary" font="secondary">
        Blog
      </Heading>
      <CardLabel
        label="Nova postagem"
        icon={
          <PlusCircleIcon
            height={theme.sizes.xxlarge}
            color={theme.colors.onSurface}
          />
        }
        onClick={() => navigate("novo-post")}
      />
      <CardLabel
        label="Editar postagens"
        icon={
          <PencilIcon
            height={theme.sizes.large}
            color={theme.colors.onSurface}
          />
        }
        onClick={() => navigate("editar-post")}
      />
    </SimplePage>
  );
}

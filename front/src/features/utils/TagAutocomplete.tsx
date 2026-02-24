import React, { useState } from "react";
import styled from "styled-components";
import { theme } from "./theme";


const TagContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0.5rem;
  min-height: 2rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  cursor: pointer;
`;


const Tag = styled.div`
  background-color: ${theme.colors.background};
  padding: 0.5rem;
  border-radius: 10px;
  display: flex;
  align-items: center;
`;


const RemoveButton = styled.button`
  margin-left: 0.5rem;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.9rem;
  color: ${theme.colors.text};
`;

// Estilo para o modal
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: #fff;
  padding: 2rem;
  border-radius: 10px;
  width: 300px;
  max-width: 80%;
  z-index: 1001;
`;

const InputField = styled.input`
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  margin-top: 1rem;
`;

const SuggestionsList = styled.ul`
  margin-top: 1rem;
  padding: 0;
  list-style-type: none;
  border: 1px solid #ccc;
  border-radius: 5px;
  max-height: 150px;
  overflow-y: auto;
`;

const SuggestionItem = styled.li`
  padding: 0.5rem;
  cursor: pointer;
  &:hover {
    background-color: #f0f0f0;
  }
`;

const predefinedTags = ["Vacinado", "Castrado", "Vermifugado", "Sociável", "Calmo", "Dócil"];

export default function TagAutocomplete({tags, setTags}) {

  const [inputValue, setInputValue] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddTag = (tag: string) => {
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag]);
      setInputValue("");
      setIsModalOpen(false); 
    }
  };

    const handleRemoveTag = (tag: string) => {
    
    setTags(tags.filter((t) => t !== tag));
  };

  return (
    <div>

      <TagContainer onClick={() => setIsModalOpen(true)}>
        {tags.map((tag) => (
          <Tag
            key={tag}
            onClick={(e) => {
              handleRemoveTag(tag);
              e.stopPropagation();
            }}
          >
            {tag}
            <RemoveButton>x</RemoveButton>
          </Tag>
        ))}
      </TagContainer>

      {isModalOpen && (
        <ModalOverlay>
          <ModalContent>
            <h3>Adicionar Tag</h3>


            <InputField
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Digite uma nova tag..."
            />


            <SuggestionsList>
              {predefinedTags
                .filter((tag) => !tags.includes(tag))
                .map((suggestion) => (
                  <SuggestionItem
                    key={suggestion}
                    onClick={() => handleAddTag(suggestion)}
                  >
                    {suggestion}
                  </SuggestionItem>
                ))}
            </SuggestionsList>

            <button onClick={() => handleAddTag(inputValue)}>Adicionar</button>
            <button onClick={() => setIsModalOpen(false)}>Fechar</button>
          </ModalContent>
        </ModalOverlay>
      )}
    </div>
  );
}

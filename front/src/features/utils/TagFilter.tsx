import React, { useState } from "react";
import styled from "styled-components";
import { theme } from "../utils/theme";

const TagContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  margin-right: 1rem;
  height: 2.2rem;
  flex: 1;
  border: 1px solid #ccc;
  border-radius: 5px;
  cursor: pointer;
  background-color: ${theme.colors.primary};
  color: #FFFFFF;
  font-weight: bold;
  font-size: 0.8rem;
`;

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
`;

const ModalContent = styled.div`
position: relative;
  background: #fff;
  padding: 2rem;
  border-radius: 10px;
  width: 300px;
  max-width: 80%;
`;

const Tag = styled.div`
  background-color: ${theme.colors.background};
  padding: 0.5rem;
  border-radius: 10px;
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const RemoveButton = styled.button`
  margin-left: 0.5rem;
  background: none;
  border: none;
  cursor: pointer;
  width: 15px;
  margin-left: 1px;
  text-align: center;
  font-size: 0.9rem;
  color: ${theme.colors.text};
  &:hover{
    border-radius:50%;
    background-color: gray;
  }
`;

const InputField = styled.input`
  width: 94%;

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

const CloseButton = styled.span`
  position: absolute;
  top: 5px;
  right: 10px;
  color: #4d4d4d;
  font-size: 2rem;
  font-weight: bold;
  &:hover,
  &:focus {
    color: #bbb;
    text-decoration: none;
    cursor: pointer;
  }
`;

const Buttons = styled.div`
    display: flex;
    justify-content: center;
    margin-top: 1rem
`;

export const TagsButton = styled.button`
  color: ${theme.colors.onPrimaryContainer};
  font-weight: bold;
  padding: 0.63rem 1rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  &:hover {
    transform: scale(1.1);
  }

`;

const predefinedTags = ["Vacinado", "Castrado", "Vermifugado", "Sociável", "Calmo", "Dócil"];

export default function TagFilter({ tags, setTags }) {
  const [inputValue, setInputValue] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddTag = (tag: string) => {
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag]);
      setInputValue("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  return (
    <div style={{ flex: 1.3}}>
      <TagContainer onClick={() => setIsModalOpen(true)}>
        <span style={{ padding: '10px'}}>Adicionar Tags</span>
      </TagContainer>

      {isModalOpen && (
        <ModalOverlay style={{ zIndex: 1}}>
          <ModalContent>
            <CloseButton onClick={() => setIsModalOpen(false)}>&times;</CloseButton>
            <h3 style={{marginBottom: '0.5rem'}}>Tags</h3>
            {tags.map((tag) => (
                <Tag key={tag}>
                {tag}
                <RemoveButton onClick={() => handleRemoveTag(tag)}>x</RemoveButton>
              </Tag>
            ))}
            <h4 style={{marginTop: '0.7rem'}}>Adicionar Tag</h4>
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
            <Buttons>
            <TagsButton style={{backgroundColor: theme.colors.primary}} onClick={(e) => {handleAddTag(inputValue); e.preventDefault()}}>Adicionar</TagsButton>    
            </Buttons>
          </ModalContent>
        </ModalOverlay>
      )}
    </div>
  );
}
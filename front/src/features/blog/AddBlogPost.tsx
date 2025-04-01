import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import SimplePage from '../utils/SimplePage';
import { Editor } from '@tinymce/tinymce-react';
import styled from 'styled-components';
import { theme } from '../utils/theme';

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
`;

const Input = styled.input`
  padding: 0.5rem;
  border-radius: 5px;
  border: 1px solid ${theme.colors.primary};
  font-size: 1rem;
`;

const Button = styled.button`
  padding: 0.5rem 1rem;
  border-radius: 5px;
  border: none;
  background-color: ${theme.colors.primary};
  color: white;
  font-size: 1rem;
  cursor: pointer;
  &:hover {
    background-color: ${theme.colors.onPrimary};
  }
`;

const Label = styled.label`
  font-size: 0.8rem;
  color: #000;
  display: block;
  margin-bottom: 0;
`;

export default function AddBlogPost() {
  const editorRef = useRef<Editor['editor'] | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [photo, setPhoto] = useState('');
  const navigate = useNavigate();
  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const handleEditorChange = (content: string) => {
    setContent(content);
  };

  const handleFotosChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const foto = String(reader.result);
        setPhoto(foto);
      };
      reader.onerror = (error) => {
        console.error("Erro ao ler o arquivo:", error);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const user = localStorage.getItem('user');
    if (!user) {
      alert('Usuário não autenticado. Por favor, faça login novamente.');
      return;
    }
    const parsedUser = JSON.parse(user);
    const token = parsedUser.token;
    const post = { title, content, photo};

    try {
      const response = await fetch(`${BASE_URL}createBlog`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-access-token': token
        },
        body: JSON.stringify(post),
      });

      if (response.ok) {
        navigate(-1);
      } else {
        console.error('Erro ao adicionar a postagem');
      }
    } catch (error) {
      console.error('Erro ao adicionar a postagem:', error);
    }
  };

  return (
    <SimplePage title="Adicionar post">
      <Form onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <Label htmlFor="file-upload">Insira aqui a foto que aparecerá junto ao título (opcional):</Label>
        <Input
          type="file"
          id="file-upload"
          onChange={handleFotosChange}
          accept="image/*"
        />
        <Editor
          tinymceScriptSrc='/tinymce/tinymce.min.js'
          licenseKey='gpl'
          onInit={(_evt, editor) => editorRef.current = editor}
          initialValue=''
          init={{
            height: 600,
            menubar: 'edit insert format tools table help',
            language: 'pt_BR',
            plugins: 'preview importcss searchreplace autolink directionality visualblocks visualchars fullscreen image link media table charmap pagebreak nonbreaking anchor insertdatetime advlist lists wordcount help charmap quickbars emoticons accordion',
            toolbar: 'undo redo | accordion | blocks fontfamily fontsizeinput | bold italic underline strikethrough forecolor backcolor | align numlist bullist | link image | table media | lineheight outdent indent | removeformat | charmap emoticons | fullscreen preview',
            image_advtab: true,
            promotion: false,
            branding: false,
            elementpath: false,
            importcss_append: true,
            file_picker_types: 'image',
            file_picker_callback: function (cb, value, meta) {
              var input = document.createElement('input');
              input.setAttribute('type', 'file');
              input.setAttribute('accept', 'image/*');
              input.onchange = function (event: Event) {
                const target = event.target as HTMLInputElement;
                const file = target.files?.[0];
                if(file){
                var reader = new FileReader();
                reader.onload = function () {
                  var id = 'blobid' + (new Date()).getTime();
                  var blobCache = tinymce.activeEditor.editorUpload.blobCache;
                  var base64 = reader.result?.toString().split(',')[1];
                  var blobInfo = blobCache.create(id, file, base64 || '');
                  blobCache.add(blobInfo);
                  cb(blobInfo.blobUri(), { title: file.name });
                };
                reader.readAsDataURL(file);
                }
              };
              input.click();
            },
            image_caption: true,
            quickbars_selection_toolbar: 'bold italic | quicklink h2 h3 blockquote quickimage quicktable',
            noneditable_class: 'mceNonEditable',
            toolbar_mode: 'sliding',
            contextmenu: 'link image table',
            content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:16px }'
          }}
          onEditorChange={handleEditorChange}
        />
        <Button type="submit">Adicionar Post</Button>
      </Form>
    </SimplePage>
  );
}
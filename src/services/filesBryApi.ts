import axios from 'axios';

// Não colocar timeout, pois isso pode interferir com o upload de arquivos grandes
const fileBryApi = axios.create({
  baseURL: import.meta.env.VITE_FILES_BRY_URL,
});

export default fileBryApi;

import { useState, useEffect } from 'react';
import axios from 'axios';
import type { AutorExterno } from '../types'; 

interface FetchState {
  autores: AutorExterno[];
  loading: boolean;
  error: string | null;
}
interface UsuarioRandomico {
  name: {
    first: string;
    last: string;
  };
  picture: {
    medium: string;
  };
}

export const useFetchAutores = (quantidade: number = 15): FetchState => {
  const [estado, setEstado] = useState<FetchState>({
    autores: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchAutores = async () => {
      setEstado(prev => ({ ...prev, loading: true, error: null }));
      
      try {
        const response = await axios.get(`https://randomuser.me/api/?results=${quantidade}&inc=name,picture`);
        
        const novosAutores: AutorExterno[] = response.data.results.map((user: UsuarioRandomico) => ({
          nome: `${user.name.first} ${user.name.last}`,
          foto: user.picture.medium,
        }));
        
        setEstado({
          autores: novosAutores,
          loading: false,
          error: null,
        });

      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Erro desconhecido ao conectar com a API.';
        setEstado({
          autores: [],
          loading: false,
          error: errorMessage,
        });
      }
    };

    fetchAutores();
  }, [quantidade]); 

  return estado;
};
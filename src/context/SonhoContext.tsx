import { createContext, useState, useEffect, type ReactNode } from 'react';
import type { DadosDoFormulario, SonhoPrivado } from '../types';

// definindo a interface do contexto pra garantir a tipagem correta das funções e dados
export interface SonhoContextType {
  sonhos: SonhoPrivado[];
  criarSonho: (dados: DadosDoFormulario) => void;
  editarSonho: (id: string, sonhoEditado: SonhoPrivado) => void;
  excluirSonho: (id: string) => void;
  favoritarSonho: (id: string) => void;
  arquivarSonho: (id: string) => void;
}

// colocando essa linha pra não dar erro no github por conta de não ter um arquivo provider separado
// eslint-disable-next-line react-refresh/only-export-components  
export const SonhoContext = createContext<SonhoContextType | undefined>(undefined);

export const SonhoProvider = ({ children }: { children: ReactNode }) => {
  // inicializo o state pegando do localstorage, se não tiver nada lá começo com array vazio
  const [sonhos, setSonhos] = useState<SonhoPrivado[]>(() => {
    const salvo = localStorage.getItem('MEUS_SONHOS');
    if (salvo) {
      return JSON.parse(salvo);
    } else {
      return [];
    }
  });

  // efeito pra salvar no storage toda vez que a lista de sonhos mudar, assim persiste os dados
  useEffect(() => {
    localStorage.setItem('MEUS_SONHOS', JSON.stringify(sonhos));
  }, [sonhos]);

  
  const criarSonho = (dados: DadosDoFormulario) => {
    // monto o objeto novo gerando um id único e pegando a data atual
    const novoSonho: SonhoPrivado = {
      id: crypto.randomUUID(),
      data: new Date().toISOString(),
      isFavorito: false,
      isArquivado: false,
      titulo: dados.titulo,
      descricao: dados.descricao,
      nivelAbsurdo: dados.nivelAbsurdo,
      categorias: dados.categorias,
      impactoEmocional: dados.impactoEmocional,
      qualidade: dados.qualidade
    };

    setSonhos([...sonhos, novoSonho]);
  }

  // uso um filter simples pra remover o sonho da lista pelo id
  function excluirSonho(id: string) {
    const listaAtualizada = sonhos.filter((sonho) => {
      if (sonho.id !== id) {
        return true;
      } else {
        return false;
      }
    });
    setSonhos(listaAtualizada);
  }

  // percorro a lista e inverto o booleano de favorito quando acho o id certo
  function favoritarSonho(id: string) {
    const listaAtualizada = sonhos.map((sonho) => {
      if (sonho.id === id) {
        return {
          ...sonho,
          isFavorito: !sonho.isFavorito
        };
      } else {
        return sonho;
      }
    });
    setSonhos(listaAtualizada);
  }

  // mesma lógica do favorito, mas pro status de arquivado
  function arquivarSonho(id: string) {
    const listaAtualizada = sonhos.map((sonho) => {
      if (sonho.id === id) {
        return {
          ...sonho,
          isArquivado: !sonho.isArquivado
        };
      } else {
        return sonho;
      }
    });
    setSonhos(listaAtualizada);
  }
  // uso o map pra substituir o objeto antigo pelo editado na lista
  function editarSonho(id: string, sonhoEditado: SonhoPrivado) {
    const listaAtualizada = sonhos.map((sonho) => {
      if (sonho.id === id) {
        return sonhoEditado; 
      } else {
        return sonho; 
      }
    });
    setSonhos(listaAtualizada);
  }

  return (
    <SonhoContext.Provider value={{ 
      sonhos, 
      criarSonho, 
      editarSonho, 
      excluirSonho, 
      favoritarSonho,
      arquivarSonho
    }}>
      {children}
    </SonhoContext.Provider>
  );
};
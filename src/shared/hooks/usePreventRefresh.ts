import { useEffect } from 'react';

/**
 * Hook para prevenir que o usuário atualize ou feche a página durante operações importantes
 * @param isActive - Booleano que indica se a prevenção deve estar ativa
 * @param message - Mensagem opcional a ser exibida ao usuário
 *
 * NOTA IMPORTANTE: Por questões de segurança, a maioria dos navegadores modernos
 * (Chrome, Firefox, Safari, Edge) ignora a mensagem personalizada e exibe apenas
 * uma mensagem genérica padrão. Isso é uma limitação imposta pelos navegadores
 * e não um problema do código.
 */
export const usePreventRefresh = (
  isActive: boolean,
  message: string = 'Operação em andamento. Se você sair agora, os dados podem ser perdidos.'
): void => {
  useEffect(() => {
    // Função que será chamada quando o usuário tentar atualizar/fechar a página
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (isActive) {
        // Padrão para navegadores modernos
        event.preventDefault();

        // Define a mensagem personalizada
        // NOTA: A maioria dos navegadores modernos ignora esta mensagem personalizada
        // e mostra apenas uma mensagem genérica padrão por questões de segurança
        event.returnValue = message;
        return message;
      }
    };

    // Adiciona o evento apenas quando isActive for true
    if (isActive) {
      window.addEventListener('beforeunload', handleBeforeUnload);
    }

    // Função de limpeza para remover o evento quando o componente for desmontado
    // ou quando isActive mudar para false
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [isActive, message]); // Re-executa o efeito quando isActive ou message mudar
};

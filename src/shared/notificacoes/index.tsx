import { IoNotificationsOutline } from 'react-icons/io5';
import { Popover, PopoverContent, PopoverTrigger } from '../popover';
import { ScrollArea } from '../scrollarea';
import {
  MailOpen,
  ThumbsUp,
  RefreshCw,
  File,
  Mail,
  FileText,
  AlertCircle,
} from 'lucide-react';

const notifications = [
  {
    id: 1,
    message: 'Seu documento foi enviado para assinatura',
    time: '2 minutos atrás',
    icon: MailOpen,
    read: false,
  },
  {
    id: 2,
    message: "Assinatura do documento 'Contrato 123' foi concluída",
    time: '1 hora atrás',
    icon: ThumbsUp,
    read: false,
  },
  {
    id: 3,
    message: "O documento 'Relatório Financeiro' foi certificado digitalmente",
    time: '2 horas atrás',
    icon: File,
    read: false,
  },
  {
    id: 4,
    message: "Novo comentário na revisão do documento 'Proposta Comercial'",
    time: '3 horas atrás',
    icon: Mail,
    read: true,
  },
  {
    id: 5,
    message: 'Você tem um novo documento para revisar',
    time: '4 horas atrás',
    icon: FileText,
    read: true,
  },
  {
    id: 6,
    message:
      "O prazo para assinatura do documento 'Acordo de Confidencialidade' está expirando",
    time: '1 dia atrás',
    icon: AlertCircle,
    read: true,
  },
  {
    id: 7,
    message: 'Atualização disponível para o seu certificado digital',
    time: '2 dias atrás',
    icon: RefreshCw,
    read: true,
  },
];

function Index() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <li className="relative py-3 gap-1 flex flex-col items-center w-full cursor-pointer border-l-4 hover:border-[#301A8E] border-[#555]">
          <IoNotificationsOutline className="w-6 h-6" />
          <span className="text-[9px] text-center">Notificações</span>

          <span className="absolute h-4 top-2 left-8 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
            3
          </span>
        </li>
      </PopoverTrigger>
      <PopoverContent side="right" className="bg-white w-96">
        <ScrollArea className="bg-white h-96">
          <div className="px-4 py-2">
            {notifications.map(notification => {
              const Icon = notification.icon;
              return (
                <div
                  key={notification.id}
                  className={`mb-4 last:mb-0 p-3 rounded-lg transition-colors ${
                    notification.read
                      ? 'bg-gray-50 hover:bg-gray-100'
                      : 'bg-blue-50 hover:bg-blue-100'
                  }`}
                >
                  <div className="flex items-center">
                    <Icon
                      className={`h-5 w-5 mr-2 ${
                        notification.read ? 'text-gray-400' : 'text-blue-500'
                      }`}
                    />
                    <div>
                      <p
                        className={`text-sm ${
                          notification.read
                            ? 'text-gray-600'
                            : 'text-gray-900 font-medium'
                        }`}
                      >
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-400">
                        {notification.time}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}

export default Index;

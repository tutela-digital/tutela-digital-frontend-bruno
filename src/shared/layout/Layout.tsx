import { ShieldIcon, X } from 'lucide-react';
import { Outlet, useNavigate } from 'react-router-dom';
import { FaPowerOff, FaShieldAlt, FaSearch } from 'react-icons/fa';
import Notificacoes from '../notificacoes';
import { Paths } from '../../infra/paths';
import { Toaster } from '@/components/ui/toaster';
import { useEffect, useRef, useState } from 'react';
import useGetTagsByUser from '@/features/Home/hooks/useGetTagsByUser';
import { Tag } from '@/features/Home/components/Tag';
import useFilesFilters from '@/features/Home/hooks/useFilesFilters';

export default function Layout() {
  const navigate = useNavigate();

  return (
    <div className="grid grid-rows-layout h-screen">
      <header className="bg-primary px-10 min-h-16 flex justify-between items-center">
        <div className="flex items-center">
          <FaShieldAlt fontSize={30} color="#fff" />
          <h1 className="text-2xl font-bold ml-4 text-white">Tutela Digital</h1>
        </div>

        <MultiSelectSearch />

        <div className="flex items-center text-white">
          <span className="mr-5 font-bold">Olá, Rodolfo Ramos</span>
          <button
            className="flex items-center text-primary hover:opacity-90 bg-white px-2 py-1 rounded-md"
            onClick={() => navigate(Paths.LOGIN)}
          >
            <FaPowerOff fontSize={16} color="#825b3b" />
            <span className="ml-1 font-bold">Sair</span>
          </button>
        </div>
      </header>

      <section className="grid grid-cols-layout">
        <nav className="bg-[#ededed] text-[#21242B] shadow-sm">
          <ul className="flex flex-col items-center">
            <li className="bg-white py-3 gap-1 flex flex-col items-center border-l-4 border-[#301A8E] w-full">
              <ShieldIcon className="w-6 h-6" />
              <span className="text-[9px] text-center">Meus arquivos</span>
            </li>
            <Notificacoes />
          </ul>
        </nav>

        <main>
          <Outlet />
          <Toaster />
        </main>
      </section>
    </div>
  );
}

const MultiSelectSearch = () => {
  const { data: tags, isLoading } = useGetTagsByUser();
  const [searchText, setSearchText] = useState('');
  const [selectedItems, setSelectedItems] = useState<Tag[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [availableItems, setAvailableItems] = useState<Tag[]>([]);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const { setTagIdsFilter } = useFilesFilters();

  useEffect(() => {
    if (tags?.tags) {
      const filtered = tags.tags.filter(
        (item: Tag) => !selectedItems.some(selected => selected.id === item.id)
      );
      setAvailableItems(filtered);
    }
  }, [selectedItems, tags?.tags]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        event.target instanceof Node &&
        !wrapperRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredItems =
    availableItems?.filter(item =>
      item.name.toLowerCase().includes(searchText.toLowerCase())
    ) ?? [];
  const needToPaddingTop = selectedItems.length > 4 ? true : false;
  return (
    <div className="relative w-full max-w-screen-md" ref={wrapperRef}>
      <div
        className={`flex bg-white rounded-lg shadow-lg border border-gray-200 max-h-60 overflow-y-auto z-50 ${needToPaddingTop ? 'mt-8' : ''}`}
      >
        <div className="flex flex-wrap flex-grow gap-2 p-2 items-start min-h-[40px]">
          <div className="flex flex-wrap gap-2 w-full">
            {selectedItems.map(item => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1 bg-primary text-white px-2 rounded-sm text-sm h-8"
              >
                {item.name}
                <button
                  onClick={() => {
                    setSelectedItems(
                      selectedItems.filter(tag => tag.id !== item.id)
                    );
                  }}
                  className="hover:text-brown-900"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
            <input
              disabled={isLoading || tags?.tags.length === 0}
              type="text"
              value={searchText}
              onChange={e => {
                setSearchText(e.target.value);
                setIsOpen(true);
              }}
              onClick={() => setIsOpen(true)}
              placeholder={
                isLoading
                  ? 'Buscando tags...'
                  : selectedItems.length === 0
                    ? 'Buscar documentos por tags'
                    : ''
              }
              className="flex-grow px-4 py-2 text-gray-700 focus:outline-none h-8"
            />
          </div>
        </div>
        <div className="flex items-start pt-2 pr-2">
          <button
            className="px-3 h-8 hover:bg-gray-100 rounded-full"
            onClick={() => setTagIdsFilter(selectedItems.map(item => item.id))}
          >
            <FaSearch color="#825b3b" />
          </button>
        </div>
      </div>

      {isOpen && filteredItems.length > 0 && (
        <div className="absolute mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 max-h-60 overflow-y-auto z-50">
          {filteredItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setSelectedItems([...selectedItems, item]);
                setSearchText('');
                setIsOpen(false);
              }}
              className="w-full text-left px-4 py-2 hover:bg-brown-50 text-gray-700"
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

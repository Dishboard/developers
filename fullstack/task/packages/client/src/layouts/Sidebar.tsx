import { NavLink } from 'react-router-dom';

interface SidebarProps {
  onClose?: () => void;
}

export const Sidebar = ({ onClose }: SidebarProps) => {
  const navigation = [
    { name: 'Dashboard', href: '/' },
    { name: 'Exchange Rates', href: '/rates' },
    { name: 'Currency Converter', href: '/converter' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-full flex flex-col">
      <div className="flex h-16 items-center border-b border-gray-200 px-4 justify-between">
        <span className="text-xl font-bold text-indigo-600">ExchangeApp</span>
        <button 
          className="md:hidden text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div className="flex flex-col py-6 flex-grow">
        <nav className="flex-1 space-y-1 px-4">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                isActive
                  ? 'bg-indigo-50 text-indigo-700 group flex items-center px-3 py-3 text-sm font-medium rounded-md'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-3 py-3 text-sm font-medium rounded-md'
              }
              onClick={onClose}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}; 
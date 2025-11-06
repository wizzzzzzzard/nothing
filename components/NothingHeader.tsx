import type { FC } from 'react';

const NothingHeader: FC = () => {
  return (
    <header className="bg-gray-200 py-4">
      <nav className="container mx-auto flex justify-between">
        <h2 className="text-lg font-bold">Nothing</h2>
        <ul className="flex items-center space-x-4">
          <li><a href="#" className="text-gray-600 hover:text-gray-900">Home</a></li>
          <li><a href="#" className="text-gray-600 hover:text-gray-900">About</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default NothingHeader;
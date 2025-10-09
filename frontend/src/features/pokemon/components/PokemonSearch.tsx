import React, { useState } from 'react';
import { type PaginatedCardResponse, type PokemonCardBrief } from '../types/PokemonTypes';
import type { AddToCollectionRequest, UserCollection } from '../../collection/types/CollectionTypes';
import AddToCollectionModal from '../../collection/components/AddToCollectionModal';
import { useNavigate } from 'react-router-dom';

interface PokemonSearchProps {
  onAddToCollection?: (newItem: UserCollection) => void; // Make it optional for flexibility
}

const PokemonSearch: React.FC<PokemonSearchProps> = ({ onAddToCollection }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const [cards, setCards] = useState<PokemonCardBrief[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const itemsPerPage = 20;
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);
  const [isFirst, setIsFirst] = useState(false);
  const [isLast, setIsLast] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  // Add to collection state
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCard, setSelectedCard] = useState<PokemonCardBrief | null>(null);
  const [addingToCollection, setAddingToCollection] = useState(false);

  const handleCardClick = (cardId: string) => {
    navigate(`/card/${cardId}`);
  };

  const handleSearch = async (pageNumber: number = 1) => {
    if (!searchQuery.trim()) {
      setCards([]);
      setHasSearched(false);
      return;
    }

    setLoading(true);
    setError('');
    setHasSearched(true);

    try {
      const response = await fetch(`http://localhost:8080/api/pokemon/cards/search?name=${encodeURIComponent(searchQuery)}&page=${pageNumber}&size=${itemsPerPage}`, {
        credentials: 'include' // Important for your cookie-based auth
      });

      if (!response.ok) {
        throw new Error('Failed to search Pokemon cards');
      }

      const data: PaginatedCardResponse = await response.json();
      setCards(data.cards);
      setCurrentPage(data.currentPage);
      setTotalPages(data.totalPages);
      setTotalItems(data.totalItems);
      setHasNext(data.hasNext);
      setHasPrevious(data.hasPrevious);
      setIsFirst(data.isFirst);
      setIsLast(data.isLast);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while searching');
      setCards([]);
      setCurrentPage(1);
      setTotalPages(0);
      setTotalItems(0);
      setHasNext(false);
      setHasPrevious(false);
      setIsFirst(false);
      setIsLast(false);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      setCurrentPage(1);
      handleSearch();
    }
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    handleSearch(newPage);
  };

  const handleSearchClick = () => {
    setCurrentPage(1); // Reset to first page on new search
    handleSearch(1);
  };

  const handleAddToCollection = (card: PokemonCardBrief) => {
    setSelectedCard(card);
    setShowAddModal(true);
  };

  const submitAddToCollection = async (request: AddToCollectionRequest) => {
    console.log('submitAddToCollection called with:', request); 

    setAddingToCollection(true);
    
    try {
      console.log('Making API call to /api/collection');
      const response = await fetch('http://localhost:8080/api/collection', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(request)
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        throw new Error('Failed to add card to collection');
      }

      const newItem: UserCollection = await response.json();

      // Success! Close modal and show success message
      setShowAddModal(false);
      setSelectedCard(null);
      
      // Call the callback if provided (for when used in CollectionPage modal)
      if (onAddToCollection) {
        onAddToCollection(newItem);
      } else {
        alert(`${selectedCard?.name} added to your collection!`);
      }
      
    } catch (err) {
      console.error('Error adding card to collection:', err);
      setError(err instanceof Error ? err.message : 'Failed to add card to collection');
    } finally {
      setAddingToCollection(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Search Pokemon Cards</h2>
      
      {/* Search Input */}
      <div className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Enter Pokemon name (e.g., Pikachu)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleSearchClick}
            disabled={loading}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {/* Results Header with Pagination Info */}
      {cards && cards.length > 0 && (
        <div className="mb-4 flex justify-between items-center">
          <p className="text-gray-600">
            Showing {((currentPage - 1) * itemsPerPage) + 1}-{Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} cards
          </p>
          {totalPages > 1 && (
            <div className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </div>
          )}
        </div>
      )}

      {/* Results */}
      {cards && cards.length > 0 && (
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {cards.map((card) => (
              <div key={card.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                {/* Make the image and title clickable */}
                <div
                  className='cursor-pointer'
                  onClick={() => handleCardClick(card.id)}
                >
                  <div className="aspect-w-3 aspect-h-4 bg-gray-100">
                    <img
                      src={card.thumbnailImageUrl || '/src/assets/placeholder.png'}
                      alt={card.name}
                      className="w-full h-48 object-contain p-2"
                      onError={(e) => {
                        // Fallback to high quality if thumbnail fails
                        const target = e.target as HTMLImageElement;
                        target.src = card.highQualityImageUrl || '/src/assets/placeholder.png';
                      }}
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1">{card.name}</h3>
                    <p className="text-sm text-gray-600">ID: {card.id}</p>
                    <p className="text-sm text-gray-600">Local ID: {card.localId}</p>
                  </div>
                </div>
                <div className='px-4 pb-4'>
                  <button
                    onClick={() => handleAddToCollection(card)}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors text-sm font-medium"
                  >
                    Add to Collection
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2 mt-6">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={isFirst || !hasPrevious}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              {/* Page numbers */}
              {totalPages && Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    disabled={loading}
                    className={`px-3 py-2 border text-sm font-medium rounded-md ${
                      currentPage === pageNum
                        ? 'bg-blue-500 text-white border-blue-500'
                        : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={isLast || !hasNext}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {/* No Results */}
      {!cards && hasSearched && !loading && !error && (
        <div className="text-center py-8">
          <p className="text-gray-600">No cards found for "{searchQuery}"</p>
          <p className="text-sm text-gray-500 mt-2">Try a different Pokemon name</p>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <p className="text-gray-600 mt-2">Searching...</p>
        </div>
      )}

      {/* Add to Collection Modal */}
      {showAddModal && selectedCard && (
        <AddToCollectionModal
          card={selectedCard}
          onSubmit={submitAddToCollection}
          onClose={() => {
            setShowAddModal(false);
            setSelectedCard(null);
          }}
          loading={addingToCollection}
        />
      )}

    </div>
  );
};

export default PokemonSearch;
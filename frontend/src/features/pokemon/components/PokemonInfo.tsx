import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { type PokemonCard } from '../types/PokemonTypes';
import AddToCollectionModal from '../../collection/components/AddToCollectionModal';
import type { AddToCollectionRequest } from '../../collection/types/CollectionTypes';

const PokemonInfo: React.FC = () => {
    const { cardId } = useParams<{ cardId: string }>();
    const navigate = useNavigate();
    const [card, setCard] = useState<PokemonCard | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Add to collection state
    const [showAddModal, setShowAddModal] = useState(false);
    const [addingToCollection, setAddingToCollection] = useState(false);

    useEffect(() => {
        if (cardId) {
            fetchCardDetails(cardId);
        }
    }, [cardId]);

    const fetchCardDetails = async (id: string) => {
        setLoading(true);
        setError('');

        try {
            const response = await fetch(`http://localhost:8080/api/pokemon/cards/${id}`, {
                credentials: 'include'
            });

            if (!response.ok) {
                throw new Error('Failed to fetch card details');
            }

            const data: PokemonCard = await response.json();
            setCard(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load card details');
        } finally {
            setLoading(false);
        }
    }

    const handleAddToCollection = () => {
        setShowAddModal(true);
    };

    const submitAddToCollection = async (request: AddToCollectionRequest) => {
        setAddingToCollection(true);
        
        try {
            const response = await fetch('http://localhost:8080/api/collection', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(request)
            });

            if (!response.ok) {
                throw new Error('Failed to add card to collection');
            }

            setShowAddModal(false);
            alert(`${card?.name} added to your collection!`);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to add card to collection');
        } finally {
            setAddingToCollection(false);
        }
    };

    if (loading) {
        return (
            <div className='max-w-4xl mx-auto p-6'>
                <div className='className="text-center py-8'>
                    <div className='inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500'></div>
                    <p className='text-gray-600 mt-2'>Loading card details...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className='max-w-4xl mx-auto p-6'>
                <div className='text-center py-8'>
                    <p className='text-red-600'>{error}</p>
                    <button
                        onClick={() => navigate(-1)}
                        className='mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600'
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div>
            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className='mb-6 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 flex items-center gap-2'
            >
                Back
            </button>

            <div className='grid grid-cols lg:grid-cols-2 gap-8'>
                {/* Card Image */}
                <div className='flex justify-center'>
                    <div className='bg-white rounded-lg shadow-lg p-4 max-w-sm'>
                        <img 
                            src={card?.highQualityImageUrl || card?.thumbnailImageUrl} 
                            alt={card?.name}
                            className='w-full h-auto object-contain'
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = '/src/assets/placeholder.png';
                            }}
                        />
                    </div>
                </div>

                {/* Card Details */}
                <div className='space y-6'>
                    <div>
                        <h1 className='text-3xl font-bold text-gray-900 mb-2'>{card?.name}</h1>
                        <p className='text-gray-600'>Card ID: {card?.id}</p>
                        {card?.localId && <p className='text-gray-600'>Local ID: {card.localId}</p>}
                    </div>

                    {/* Card Stats */}
                    <div className='bg-gray-50 rounded-lg p-4 space-y-3'>
                        {card?.category && (
                            <div>
                                <span className='font-semibold text-gray-700'>Category: </span>
                                <span className='text-gray-600'>{card.category}</span>
                            </div>
                        )}
                        {card?.rarity && (
                            <div>
                                <span className='font-semibold text-gray-700'>Rarity: </span>
                                <span className='text-gray-600'>{card.rarity}</span>
                            </div>
                        )}
                        {card?.hp && (
                            <div>
                                <span className='font-semibold text-gray-700'>HP: </span>
                                <span className='text-gray-600'>{card.hp}</span>
                            </div>
                        )}
                        {card?.types && card.types.length > 0 && (
                            <div>
                                <span className='font-semibold text-gray-700'>Type(s): </span>
                                <span className='text-gray-600'>{card.types.join(', ')}</span>
                            </div>
                        )}
                        {card?.set && (
                            <div>
                                <span className='font-semibold text-gray-700'>Set: </span>
                                <span className='text-gray-600'>{card.set.name}</span>
                            </div>
                        )}
                    </div>

                    {/* Add to Collection Button */}
                    <button
                        onClick={handleAddToCollection}
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-lg transition-colors text-lg font-medium"
                    >
                        Add to Collection
                    </button>
                </div>
            </div>

            {/* Add to Collection Modal */}
            {showAddModal && card && (
                <AddToCollectionModal
                    card={card}
                    onSubmit={submitAddToCollection}
                    onClose={() => setShowAddModal(false)}
                    loading={addingToCollection}
                />
            )}
        </div>
    );
};

export default PokemonInfo;
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { App } from '../App';
import { CollectionPage } from '../../features/collection/CollectionPage';
import LoginForm from '../../components/forms/LoginForm';
import RegisterForm from '../../components/forms/RegisterForm';
import UserProfile from '../../components/forms/UserProfile';
import PokemonSearch from '../../features/pokemon/components/PokemonSearch';
import LandingPage from '../../features/landing/LandingPage';
import { ProtectedRoute } from './ProtectedRoute';
import PokemonInfo from '../../features/pokemon/components/PokemonInfo';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true,
                element: <Navigate to="/landing" replace />,
            },
            {
                path: 'landing',
                element: <LandingPage />
            },
            {
                path: 'login',
                element: <LoginForm />,
            },
            {
                path: 'register',
                element: <RegisterForm />,
            },
            {
                path: 'collection',
                element: (
                    <ProtectedRoute>
                        <CollectionPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: 'search',
                element: (
                    <PokemonSearch />
                ),
            },
            {
                path: 'profile',
                element: (
                    <ProtectedRoute>
                        <UserProfile />
                    </ProtectedRoute>
                ),
            },
            {
                path: 'card/:cardId',
                element: (
                    <PokemonInfo />
                )
            }
        ],
    },
]);
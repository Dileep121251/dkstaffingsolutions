/* eslint-disable react-refresh/only-export-components */
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import MainLayout from '../layouts/MainLayout';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Home = lazy(() => import('../pages/Home'));
const About = lazy(() => import('../pages/About'));
const Services = lazy(() => import('../pages/Services'));
const HowItWorks = lazy(() => import('../pages/HowItWorks'));
const Testimonials = lazy(() => import('../pages/Testimonials'));
const Pricing = lazy(() => import('../pages/Pricing'));
const Resources = lazy(() => import('../pages/Resources'));
const FAQ = lazy(() => import('../pages/FAQ'));
const Contact = lazy(() => import('../pages/Contact'));
const ApplyNow = lazy(() => import('../pages/ApplyNow'));
const BookConsultation = lazy(() => import('../pages/BookConsultation'));
const ThankYou = lazy(() => import('../pages/ThankYou'));
const NotFound = lazy(() => import('../pages/NotFound'));

const withSuspense = (component: React.ReactElement) => (
  <Suspense fallback={<LoadingSpinner />}>{component}</Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: withSuspense(<Home />) },
      { path: 'about', element: withSuspense(<About />) },
      { path: 'services', element: withSuspense(<Services />) },
      { path: 'how-it-works', element: withSuspense(<HowItWorks />) },
      { path: 'success-stories', element: <Navigate to="/testimonials" replace /> },
      { path: 'testimonials', element: withSuspense(<Testimonials />) },
      { path: 'pricing', element: withSuspense(<Pricing />) },
      { path: 'resources', element: withSuspense(<Resources />) },
      { path: 'faq', element: withSuspense(<FAQ />) },
      { path: 'contact', element: withSuspense(<Contact />) },
      { path: 'apply', element: withSuspense(<ApplyNow />) },
      { path: 'consultation', element: withSuspense(<BookConsultation />) },
      { path: 'thank-you', element: withSuspense(<ThankYou />) },
      { path: '*', element: withSuspense(<NotFound />) },
    ],
  },
]);

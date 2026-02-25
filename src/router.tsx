import { createBrowserRouter, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { Practice } from './pages/Practice';
import { Assessments } from './pages/Assessments';
import { Resources } from './pages/Resources';
import { Profile } from './pages/Profile';
import { JDAnalyzer } from './pages/JDAnalyzer';
import { Results } from './pages/Results';
import { History } from './pages/History';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/app',
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/app/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'practice',
        element: <Practice />,
      },
      {
        path: 'assessments',
        element: <Assessments />,
      },
      {
        path: 'resources',
        element: <Resources />,
      },
      {
        path: 'profile',
        element: <Profile />,
      },
      {
        path: 'analyze',
        element: <JDAnalyzer />,
      },
      {
        path: 'results',
        element: <Results />,
      },
      {
        path: 'history',
        element: <History />,
      },
    ],
  },
]);

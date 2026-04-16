import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { OverviewPage } from './pages/OverviewPage';
import { ColorsPage } from './pages/foundations/ColorsPage';
import { TypographyPage } from './pages/foundations/TypographyPage';
import { SpacingPage } from './pages/foundations/SpacingPage';
import { IconsPage } from './pages/foundations/IconsPage';
import { InputsPage } from './pages/components/InputsPage';
import { NavigationPage } from './pages/components/NavigationPage';
import { DataDisplayPage } from './pages/components/DataDisplayPage';
import { FeedbackPage } from './pages/components/FeedbackPage';
import { AIChatPage } from './pages/ai-patterns/AIChatPage';
import { AISuggestionsPage } from './pages/ai-patterns/AISuggestionsPage';
import { SmartFormsPage } from './pages/ai-patterns/SmartFormsPage';
import { RecommendationCardsPage } from './pages/ai-patterns/RecommendationCardsPage';
import { AITaskAssistantPage } from './pages/ai-patterns/AITaskAssistantPage';
import { DashboardLayoutsPage } from './pages/layouts/DashboardLayoutsPage';
import { FormsLayoutPage } from './pages/layouts/FormsLayoutPage';
import { DetailPagesPage } from './pages/layouts/DetailPagesPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: OverviewPage },
      // Foundations
      { path: 'foundations/colors', Component: ColorsPage },
      { path: 'foundations/typography', Component: TypographyPage },
      { path: 'foundations/spacing', Component: SpacingPage },
      { path: 'foundations/icons', Component: IconsPage },
      // Components
      { path: 'components/inputs', Component: InputsPage },
      { path: 'components/navigation', Component: NavigationPage },
      { path: 'components/data-display', Component: DataDisplayPage },
      { path: 'components/feedback', Component: FeedbackPage },
      // AI Patterns
      { path: 'ai-patterns/chat-interface', Component: AIChatPage },
      { path: 'ai-patterns/suggestions', Component: AISuggestionsPage },
      { path: 'ai-patterns/smart-forms', Component: SmartFormsPage },
      { path: 'ai-patterns/recommendation-cards', Component: RecommendationCardsPage },
      { path: 'ai-patterns/task-assistant', Component: AITaskAssistantPage },
      // Layouts
      { path: 'layouts/dashboards', Component: DashboardLayoutsPage },
      { path: 'layouts/forms', Component: FormsLayoutPage },
      { path: 'layouts/detail-pages', Component: DetailPagesPage },
    ],
  },
]);

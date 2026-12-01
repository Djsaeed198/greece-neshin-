import type { ToolPageSlug } from '../utils/persianRoutes';
import { TOOL_PAGES, TOOL_PAGE_LIST, type ToolPageMeta } from './tools/toolPageShared';
import { EligibilityToolPage } from './tools/EligibilityToolPage';
import { CostCalculatorToolPage } from './tools/CostCalculatorToolPage';
import { ChecklistToolPage } from './tools/ChecklistToolPage';
import { SalaryCalculatorToolPage } from './tools/SalaryCalculatorToolPage';
import { GreekLetterToolPage } from './tools/GreekLetterToolPage';
import { RouteComparatorToolPage } from './tools/RouteComparatorToolPage';
import { PhrasebookToolPage } from './tools/PhrasebookToolPage';

export { TOOL_PAGES, TOOL_PAGE_LIST };
export type { ToolPageMeta, ToolPageSlug };

export function ToolPageView({
  toolSlug,
  onSelectTool,
  onBackHome,
  onOpenArticle,
  onOpenPillar,
  onRequestConsult,
  onOpenCities,
}: {
  toolSlug: ToolPageSlug;
  onSelectTool: (slug: ToolPageSlug) => void;
  onBackHome: () => void;
  onOpenArticle: (slug: string) => void;
  onOpenPillar: (slug: string) => void;
  onRequestConsult: (summary: string) => void;
  onOpenCities?: () => void;
}) {
  const sharedProps = {
    onSelectTool,
    onBackHome,
    onOpenArticle,
    onOpenPillar,
    onRequestConsult,
    onOpenCities,
  };

  switch (toolSlug) {
    case 'eligibility':
      return <EligibilityToolPage {...sharedProps} />;
    case 'cost-calculator':
      return <CostCalculatorToolPage {...sharedProps} />;
    case 'checklist':
      return <ChecklistToolPage {...sharedProps} />;
    case 'salary':
      return <SalaryCalculatorToolPage {...sharedProps} />;
    case 'greek-letter':
      return <GreekLetterToolPage {...sharedProps} />;
    case 'route-comparator':
      return <RouteComparatorToolPage {...sharedProps} />;
    case 'phrasebook':
      return <PhrasebookToolPage {...sharedProps} />;
    default:
      return <EligibilityToolPage {...sharedProps} />;
  }
}

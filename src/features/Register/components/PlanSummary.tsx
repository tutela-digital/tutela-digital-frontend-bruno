import { Badge } from 'primereact/badge';
import { Divider } from 'primereact/divider';

import { Plan, PlanGroup } from '../types';
import {
  formatTabLabel,
  getStorageSize,
  isRecommendedPlan,
} from '../utils/planFormatters';

interface PlanSummaryProps {
  plan: Plan;
  planGroups: PlanGroup[];
}

export const PlanSummary = ({ plan, planGroups }: PlanSummaryProps) => {
  const isRecommended = isRecommendedPlan(
    plan,
    planGroups.find(g => g.plans.some(p => p.id === plan.id))?.plans || []
  );

  return (
    <>
      <Divider />
      <div className="rounded-lg border border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="flex items-center gap-3">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <span className="text-lg font-semibold text-gray-900">
                  Plano Selecionado
                </span>
                {isRecommended && (
                  <Badge
                    value="Recomendado"
                    severity="warning"
                    className="bg-amber-100 px-2 py-1 text-amber-800"
                  />
                )}
              </div>
              <div className="text-gray-600">
                {getStorageSize(plan.name)} - {formatTabLabel(plan.interval)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

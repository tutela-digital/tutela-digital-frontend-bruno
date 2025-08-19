import { TabPanel, TabView } from 'primereact/tabview';

import { Plan, PlanGroup } from '../types';
import { formatTabLabel, isRecommendedPlan } from '../utils/planFormatters';

import { PlanCard } from './PlanCard';

interface PlanTabsProps {
  planGroups: PlanGroup[];
  activeTabIndex: number;
  planId?: string | number;
  onTabChange: (index: number) => void;
  onSelectPlan: (plan: Plan) => void;
}

export const PlanTabs = ({
  planGroups,
  activeTabIndex,
  planId,
  onTabChange,
  onSelectPlan,
}: PlanTabsProps) => {
  return (
    <div className="mb-8">
      <TabView
        activeIndex={activeTabIndex}
        onTabChange={e => onTabChange(e.index)}
        pt={{
          navContainer: {
            className: 'mx-auto max-w-lg shadow-sm ',
          },
          nav: {
            className: 'flex justify-between border-none rounded-none',
          },

          panelContainer: {
            className: 'mt-8',
          },
        }}
      >
        {planGroups.map(group => (
          <TabPanel
            key={group.interval}
            header={formatTabLabel(group.interval)}
            className=""
          >
            {/* Plans Grid */}
            <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.plans.map(planItem => (
                <PlanCard
                  key={planItem.id}
                  plan={planItem}
                  isSelected={planId === planItem.id}
                  isRecommended={isRecommendedPlan(planItem)}
                  hasDiscount={
                    group.interval === 'Annual' ||
                    group.interval === 'SemiAnnual'
                  }
                  onSelect={onSelectPlan}
                />
              ))}
            </div>
          </TabPanel>
        ))}
      </TabView>
    </div>
  );
};

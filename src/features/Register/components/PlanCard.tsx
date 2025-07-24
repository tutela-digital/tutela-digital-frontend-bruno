/* eslint-disable @typescript-eslint/no-unused-vars */
// import { Badge } from 'primereact/badge';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';

import { Plan } from '../types';
import {
  formatPeriod,
  formatPrice,
  getStorageSize,
} from '../utils/planFormatters';

interface PlanCardProps {
  plan: Plan;
  isSelected: boolean;
  isRecommended: boolean;
  hasDiscount: boolean;
  onSelect: (plan: Plan) => void;
}

export const PlanCard = ({
  plan,
  isSelected,
  isRecommended,
  hasDiscount,
  onSelect,
}: PlanCardProps) => {
  return (
    <div className="relative">
      {/* Discount Badge */}
      {/* {hasDiscount && (
        <div className="absolute -top-3 -right-3 z-10">
          <Badge
            value="-17%"
            severity="success"
            className="animate-pulse rounded-full bg-green-500 px-3 py-1 text-sm font-semibold text-white"
          />
        </div>
      )} */}

      {/* Recommended Badge */}
      {isRecommended && (
        <div className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 transform">
          <div className="bg-primary-600 flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap text-white sm:px-4 sm:text-sm">
            <i className="pi pi-star-fill text-xs"></i>
            <span className="hidden sm:inline">PLANO RECOMENDADO</span>
            <span className="sm:hidden">RECOMENDADO</span>
          </div>
        </div>
      )}

      <Card
        className={`h-full transform cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
          isRecommended
            ? 'border-primary-400 shadow-primary-500 -translate-y-0.5 border-2'
            : ''
        }`}
        onClick={() => onSelect(plan)}
      >
        <div className="p-6 text-center">
          {/* Plan Name */}
          <h3 className="mb-2 text-2xl font-bold text-gray-900">
            {getStorageSize(plan.name)}
          </h3>

          {/* Price */}
          <div className="mb-4">
            <span className="text-3xl font-bold text-gray-900">
              {formatPrice(plan.amount)}
            </span>
            <span className="ml-2 text-gray-600">
              por {formatPeriod(plan.interval)}
            </span>
          </div>

          {/* Select Button */}
          <Button
            label={isSelected ? 'Selecionado' : 'Selecionar'}
            className={`w-full ${
              isSelected
                ? 'p-button-success'
                : isRecommended
                  ? 'p-primary-button'
                  : 'p-button-outlined'
            }`}
            icon={isSelected ? 'pi pi-check' : undefined}
            onClick={e => {
              e.stopPropagation();
              onSelect(plan);
            }}
          />
        </div>
      </Card>
    </div>
  );
};

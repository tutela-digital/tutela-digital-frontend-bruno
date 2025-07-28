interface PlanHeaderProps {
  title: string;
  subtitle: string;
}

export const PlanHeader = ({ title, subtitle }: PlanHeaderProps) => {
  return (
    <div className="mb-8 px-4 text-center">
      <h1 className="mb-2 text-2xl font-bold text-gray-900 sm:text-3xl">
        {title}
      </h1>
      <p className="mx-auto max-w-2xl text-base text-gray-600 sm:text-lg">
        {subtitle}
      </p>
    </div>
  );
};

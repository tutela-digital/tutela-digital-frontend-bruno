interface HeaderProps {
  title: string;
  description: string;
  subDescription?: string;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  description,
  subDescription,
}) => (
  <div className="text-center mb-6">
    <h1 className="text-2xl font-bold text-primary mb-2">{title}</h1>
    <p className="text-gray-600 mb-2">{description}</p>
    {subDescription && <p className="text-gray-600">{subDescription}</p>}
  </div>
);

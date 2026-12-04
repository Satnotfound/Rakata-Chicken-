interface RakataChickenLogoProps {
  className?: string;
}

export function RakataChickenLogo({
  className = 'w-12 h-[30px]',
}: RakataChickenLogoProps) {
  return (
    <span className="inline-flex items-center justify-center rounded-lg bg-[#FFFFFF] p-0.5 shadow-xs shrink-0 overflow-hidden">
      <img
        src="/assets/aistudio/Logo_Rakata_9e3c587a.jpeg"
        alt="Logo Ayam RAKATA"
        referrerPolicy="no-referrer"
        className={`${className} object-contain rounded-md`}
      />
    </span>
  );
}

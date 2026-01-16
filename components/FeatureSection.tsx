import React from 'react';
import { Hammer, PencilRuler, Sliders, BadgeCheck } from 'lucide-react';
import { Feature } from '../types';
import { NeonCard } from './NeonCard';

const features: Feature[] = [
  {
    id: '1',
    title: 'Сборка на\nучастке',
    description: 'Мы бережно доставляем материалы и возводим объект прямо на вашей территории за считанные дни.',
    icon: Hammer,
  },
  {
    id: '2',
    title: 'Личный\nархитектор',
    description: 'Профессиональная адаптация проекта под ваш образ жизни, бюджет и особенности ландшафта.',
    icon: PencilRuler,
  },
  {
    id: '3',
    title: 'Гибкая\nкомплектация',
    description: 'Полная свобода выбора: добавляйте или убирайте опции, меняйте планировку и материалы отделки.',
    icon: Sliders,
  },
  {
    id: '4',
    title: 'Честная\nгарантия',
    description: 'Официальная гарантия 3 года на конструктив и отделку. Мы уверены в качестве наших домов.',
    icon: BadgeCheck,
  },
];

export const FeatureSection: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center py-20 px-4 overflow-hidden bg-[#0a0a0a]">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 w-full h-[300px] bg-gradient-to-t from-black via-[#0f0518] to-transparent pointer-events-none"></div>

      {/* Grid Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
        }}
      ></div>

      <div className="relative z-10 max-w-7xl w-full mx-auto">
        
        {/* Header */}
        <div className="text-center mb-24 relative">
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tight">
            Что делает нас{' '}
            <span className="font-script text-fuchsia-500 inline-block mt-2 md:mt-0 relative transform hover:scale-105 transition-transform duration-300">
              особенными
              {/* Text Glow */}
              <span className="absolute inset-0 blur-md text-fuchsia-500 opacity-70 pointer-events-none select-none">
                особенными
              </span>
              <span className="absolute inset-0 blur-xl text-purple-600 opacity-40 pointer-events-none select-none">
                особенными
              </span>
            </span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-24 gap-x-6 pb-32">
          {features.map((feature) => (
            <NeonCard key={feature.id} feature={feature} />
          ))}
        </div>

      </div>
    </section>
  );
};
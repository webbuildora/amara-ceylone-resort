import { Award, ShieldCheck, Coffee, CalendarRange } from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data/mockData';

export default function WhyChooseUs() {
  const renderUspIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 text-gold-400 group-hover:rotate-6 transition-transform duration-300" };
    switch (iconName) {
      case 'Award': return <Award {...props} />;
      case 'ShieldCheck': return <ShieldCheck {...props} />;
      case 'Coffee': return <Coffee {...props} />;
      case 'CalendarRange': return <CalendarRange {...props} />;
      default: return <Award {...props} />;
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-gold-50 border-t border-b border-gold-400/10">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Responsive Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((usp, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              key={usp.id}
              className="group space-y-4 p-5 rounded-xl bg-navy-950/60 border border-gold-400/5 hover:border-gold-400/15 transition-all duration-300 shadow-md flex flex-col justify-start"
              id={`usp-card-${usp.id}`}
            >
              {/* Icon head */}
              <div className="w-12 h-12 rounded-lg bg-gold-400/10 flex items-center justify-center border border-gold-400/20 bg-navy-900">
                {renderUspIcon(usp.iconName)}
              </div>

              {/* Descriptions */}
              <div className="space-y-1">
                <h3 className="font-serif text-[17px] text-gold-200 font-medium">
                  {usp.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed font-sans font-light">
                  {usp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

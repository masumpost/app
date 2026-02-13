import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

export const ContactCTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-[#070e1a]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-blue-500/20 p-12 md:p-16 lg:p-20"
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-[#0a1628]" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-[80px]" />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-['Syne'] text-white mb-5 leading-tight">
                Ready to Transform
                <br />
                Your Digital Presence?
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Let's discuss your project and explore how we can help your
                business grow. Book a free consultation with our team today.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-6 rounded-xl text-base transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/20 whitespace-nowrap">
                  Get Free Consultation
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <a
                href="https://wa.me/15551234567?text=Hi! I'm interested in your services."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 hover:bg-white/5 font-semibold px-8 py-6 rounded-xl text-base transition-all duration-300 whitespace-nowrap"
                >
                  Chat on WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

import { Link } from 'react-router-dom';
import {
  Home,
  Gamepad2,
  Utensils,
  MessageCircle,
  BookOpen,
  Backpack,
  Shirt,
  Ear,
  Sparkles,
  HeartHandshake,
  CalendarCheck,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import AppointmentForm from '../components/AppointmentForm';

const HOME_AREAS = [
  { name: 'Home routines', icon: Home, color: '#087CC1' },
  { name: 'Play', icon: Gamepad2, color: '#E91E8F' },
  { name: 'Mealtimes', icon: Utensils, color: '#FF9638' },
  { name: 'Communication opportunities', icon: MessageCircle, color: '#087CC1' },
  { name: 'Reading', icon: BookOpen, color: '#75C943' },
  { name: 'School preparation', icon: Backpack, color: '#123C78' },
  { name: 'Daily self-care', icon: Shirt, color: '#FF9638' },
  { name: 'Listening activities', icon: Ear, color: '#087CC1' },
  { name: 'Sensory routines where appropriate', icon: Sparkles, color: '#75C943' },
];

export default function ParentGuidancePage() {
  return (
    <>
      <SEOHead
        title="Parent Guidance & Family-Centred Child Therapy in Nashik | PARC"
        description="Therapy works best when parents are part of the team. Practical guidance for home routines, play, communication, reading and daily self-care at PARC Nashik."
        path="/parent-guidance"
      />

      <section className="bg-gradient-to-b from-[#FFF8DF]/70 to-[#F5FAFF] pt-10 pb-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: 'Parent Resources', to: '/parent-resources' },
              { label: 'Parent Guidance' },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#123C78] font-extrabold text-xs uppercase tracking-wider shadow-sm">
                <HeartHandshake className="w-4 h-4 text-[#E91E8F]" />
                <span>Family-Centred Partnership</span>
              </span>
              <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#123C78] leading-tight">
                Therapy Works Best When Parents Are Part of the Team.
              </h1>
              <p className="text-base sm:text-lg text-[#123C78]/85 leading-relaxed">
                Children spend most of their time outside the therapy room. That&apos;s why parent
                involvement matters. Our therapists guide families with practical strategies that
                fit naturally into everyday life.
              </p>
              <blockquote className="p-5 rounded-3xl bg-white border-l-4 border-[#087CC1] shadow-soft font-display font-black text-lg sm:text-xl text-[#087CC1]">
                Small Everyday Interactions Can Create Meaningful Learning Opportunities.
              </blockquote>
              <div className="pt-1">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#087CC1] hover:bg-[#123C78] text-white font-display font-extrabold text-sm shadow-glow-blue transition-all"
                >
                  <CalendarCheck className="w-5 h-5 text-[#FFC928]" />
                  <span>BOOK AN ASSESSMENT &amp; PARENT CONSULTATION</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[2.5rem] overflow-hidden border-4 border-white shadow-soft-lg bg-white">
                <img
                  src="/images/hero-family-reading.webp"
                  alt="Indian parents and child reading and learning together with therapist guidance"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-[#123C78] mb-8 text-center">
            Our Therapists Guide Families With Practical Strategies For:
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOME_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.name}
                  className="flex items-center gap-4 p-5 rounded-4xl bg-[#F5FAFF] border border-[#087CC1]/12 shadow-sm"
                >
                  <span
                    className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shrink-0"
                    style={{ backgroundColor: area.color }}
                  >
                    <Icon className="w-6 h-6" />
                  </span>
                  <span className="font-display font-extrabold text-lg text-[#123C78]">
                    {area.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 px-4 sm:px-6 bg-[#F5FAFF]">
        <div className="max-w-4xl mx-auto">
          <AppointmentForm heading="Connect With Our Team for Parent Guidance" />
        </div>
      </section>
    </>
  );
}

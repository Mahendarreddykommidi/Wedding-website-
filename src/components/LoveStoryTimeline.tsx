import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { WEDDING_IMAGES } from '../data/weddingData';
import { TempleDivider } from './CulturalMotifs';

export function LoveStoryTimeline() {
  const { language, t } = useLanguage();

  const chapters = [
    {
      key: 'firstMeeting',
      index: '01',
      image: WEDDING_IMAGES.venueCourtyard,
    },
    {
      key: 'firstDate',
      index: '02',
      image: WEDDING_IMAGES.mehendiHaldi,
    },
    {
      key: 'proposal',
      index: '03',
      image: WEDDING_IMAGES.heroCouple,
    },
    {
      key: 'engagement',
      index: '04',
      image: WEDDING_IMAGES.engagementRings,
    },
    {
      key: 'weddingDay',
      index: '05',
      image: WEDDING_IMAGES.muhurtham,
    },
  ];

  return (
    <section id="story" className="py-16 md:py-24 bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2
            className={`text-3xl sm:text-4xl font-semibold text-[#6B1D2F] text-balance ${
              language === 'en' ? 'font-display-en' : 'font-telugu'
            }`}
          >
            {t('story.sectionTitle')}
          </h2>
          <TempleDivider />
          <p className="text-sm sm:text-base text-[#61524B] max-w-2xl mx-auto">
            {t('story.sectionSubtitle')}
          </p>
        </div>

        <div className="relative space-y-12 md:space-y-16">
          {/* Vertical center spine on desktop */}
          <div
            className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-[#B68A2D]/35"
            aria-hidden="true"
          />

          {chapters.map((chapter, idx) => {
            const isEven = idx % 2 === 0;
            const title = t(`story.milestones.${chapter.key}.title`);
            const date = t(`story.milestones.${chapter.key}.date`);
            const location = t(`story.milestones.${chapter.key}.location`);
            const description = t(`story.milestones.${chapter.key}.description`);

            return (
              <motion.article
                key={chapter.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center"
              >
                {/* Center milestone marker */}
                <div
                  className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FAF7F2] border-2 border-[#B68A2D] items-center justify-center text-xs font-semibold text-[#6B1D2F] tabular-nums z-10"
                  aria-hidden="true"
                >
                  {chapter.index}
                </div>

                {/* Photo column */}
                <div className={isEven ? 'md:order-1 md:pr-8' : 'md:order-2 md:pl-8'}>
                  <div className="overflow-hidden rounded-2xl border border-[#B68A2D]/30 bg-[#F3ECE1] aspect-[4/3]">
                    <img
                      src={chapter.image}
                      alt={title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Narrative column */}
                <div
                  className={`${
                    isEven ? 'md:order-2 md:pl-8' : 'md:order-1 md:pr-8 md:text-right'
                  } bg-white rounded-2xl border border-[#B68A2D]/25 p-6 sm:p-8`}
                >
                  <div
                    className={`flex items-center gap-2 text-xs font-medium text-[#B68A2D] mb-2 ${
                      !isEven ? 'md:justify-end' : ''
                    }`}
                  >
                    <span className="tabular-nums">{chapter.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{location}</span>
                  </div>
                  <h3
                    className={`text-2xl font-semibold text-[#6B1D2F] mb-3 ${
                      language === 'en' ? 'font-display-en' : 'font-telugu'
                    }`}
                  >
                    {title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#61524B] leading-relaxed">
                    {description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

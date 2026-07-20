'use client';

import { useTranslation } from 'react-i18next';
import { Box, Rocket, Search, Shield } from 'lucide-react';
import { WORKFLOW_STEPS, type WorkflowStepIcon } from '@/config/cv-data';

const ICONS: Record<WorkflowStepIcon, typeof Search> = {
  search: Search,
  box: Box,
  shield: Shield,
  rocket: Rocket,
};

export function WorkflowSection() {
  const { t } = useTranslation();

  return (
    <section
      id="professional-workflow"
      className="mt-24 pt-10 border-t border-slate-800 scroll-mt-24"
      aria-labelledby="professional-workflow-heading"
    >
      <h2
        id="professional-workflow-heading"
        className="text-2xl md:text-3xl font-black tracking-tight text-white"
      >
        {t('workflow.section_title')}
      </h2>

      <ol className="mt-10 max-w-3xl space-y-0">
        {WORKFLOW_STEPS.map((step, index) => {
          const Icon = ICONS[step.icon];
          const isLast = index === WORKFLOW_STEPS.length - 1;
          return (
            <li key={step.id} className="flex gap-5">
              <div className="flex w-11 shrink-0 flex-col items-center self-stretch">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/40 bg-slate-950 text-emerald-400/90"
                  aria-hidden
                >
                  <Icon className="h-4 w-4" />
                </span>
                {!isLast ? (
                  <span
                    className="mt-1 w-0.5 flex-1 min-h-[2.25rem] bg-emerald-500/30"
                    aria-hidden
                  />
                ) : null}
              </div>
              <div className={isLast ? '' : 'pb-10'}>
                <h3 className="text-base font-bold text-white">
                  {t(`workflow.${step.id}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {t(`workflow.${step.id}.body`)}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

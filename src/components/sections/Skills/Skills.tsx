'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PlusIcon } from '@/components/ui/Icons';
import { Reveal } from '@/components/motion/Reveal';
import { useReducedMotion } from '@/animations/hooks/useReducedMotion';
import { skillCategories } from '@/data/skills';
import { cn } from '@/lib/utils';
import styles from './Skills.module.scss';

export function Skills() {
  const [openId, setOpenId] = useState<string>(skillCategories[0]?.id ?? '');
  const prefersReducedMotion = useReducedMotion();

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? '' : id));
  };

  return (
    <section
      id="skills"
      className={styles.section}
      aria-labelledby="skills-heading"
    >
      <div className={styles.inner}>
        <Reveal className={styles.lead}>
          <p className={styles.eyebrow}>04 / Skills &amp; Stack</p>
          <h2 id="skills-heading" className={styles.heading}>
            Practical tools for{' '}
            <span className={styles.accentWord}>reliable</span> delivery.
          </h2>
          <p className={styles.subtitle}>
            Grouped strictly by engineering domain — no arbitrary percentages or
            inflated checklists.
          </p>
        </Reveal>

        <Reveal className={styles.accordion}>
          {skillCategories.map((category) => {
            const isOpen = openId === category.id;
            const panelId = `skills-panel-${category.id}`;
            const triggerId = `skills-trigger-${category.id}`;

            return (
              <div key={category.id} className={styles.row}>
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(category.id)}
                  >
                    <span className={styles.index}>{category.index}</span>
                    <span className={styles.label}>{category.label}</span>
                    <span
                      className={cn(styles.plusIcon, isOpen && styles.plusIconOpen)}
                      aria-hidden="true"
                    >
                      <PlusIcon width={15} height={15} />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className={styles.panelInner}>
                        <p className={styles.description}>{category.summary}</p>
                        <ul className={styles.chips}>
                          {category.items.map((item) => (
                            <li key={item} className={styles.chip}>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

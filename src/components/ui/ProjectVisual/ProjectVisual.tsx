import type { Project } from '@/types/project';
import styles from './ProjectVisual.module.scss';

interface ProjectVisualProps {
  readonly project: Project;
}

/**
 * Original technical architecture and workflow visuals derived strictly
 * from verified project scope — never fake screenshots or invented metrics.
 */
export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.visualType === 'dms-architecture') {
    const modules = project.modules ?? [];
    return (
      <div
        className={styles.frame}
        role="img"
        aria-label="Dealer Management System architecture diagram showing client hosted on Vercel, Spring Boot REST API with role-based access control hosted on Render, domain modules, and PostgreSQL database."
      >
        <div className={styles.chrome}>
          <span className={styles.chromeLabel}>
            <span className={styles.dot} aria-hidden="true" />
            System Architecture
          </span>
          <span>Spring Boot · PostgreSQL</span>
        </div>

        <div className={styles.dmsGrid}>
          <div className={styles.layerBox}>
            <div className={styles.layerTop}>
              <span className={styles.layerName}>Frontend Client</span>
              <span className={styles.layerTag}>Vercel</span>
            </div>
          </div>

          <span className={styles.connector} aria-hidden="true">
            ↓ HTTPS / REST
          </span>

          <div className={`${styles.layerBox} ${styles.layerHighlight}`}>
            <div className={styles.layerTop}>
              <span className={styles.layerName}>
                Spring Boot API · Role-Based Access Control
              </span>
              <span className={styles.layerTag}>Render</span>
            </div>
            <div className={styles.moduleGrid}>
              {modules.map((mod) => (
                <span key={mod} className={styles.modulePill}>
                  {mod}
                </span>
              ))}
            </div>
          </div>

          <span className={styles.connector} aria-hidden="true">
            ↓ Relational Persistence
          </span>

          <div className={styles.layerBox}>
            <div className={styles.layerTop}>
              <span className={styles.layerName}>PostgreSQL Database</span>
              <span className={styles.layerTag}>ACID / SQL</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const steps = project.workflowSteps ?? [];
  return (
    <div
      className={styles.frame}
      role="img"
      aria-label="Supply Chain Logistics Management Platform order-to-delivery workflow diagram covering stock verification, fulfillment, packing, shipment, logistics, and delivery."
    >
      <div className={styles.chrome}>
        <span className={styles.chromeLabel}>
          <span className={styles.dot} aria-hidden="true" />
          Order-to-Delivery Pipeline
        </span>
        <span>Django · PostgreSQL</span>
      </div>

      <ol className={styles.pipeline}>
        {steps.map((step, index) => (
          <li key={step.label} className={styles.stage}>
            <div className={styles.stageHeader}>
              <span className={styles.stageTitle}>{step.label}</span>
              <span className={styles.stageNum}>0{index + 1}</span>
            </div>
            <span className={styles.stageDetail}>{step.detail}</span>
          </li>
        ))}
      </ol>

      <div className={styles.pipelineFooter}>
        <span>Django REST APIs</span>
        <span>Inventory · Warehouse · Scheduling</span>
      </div>
    </div>
  );
}

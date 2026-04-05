import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.mainContainer}> 
      {/* PARTIE GAUCHE FIXE */}
      <div className={styles.leftSidebar}>
        <h1 className={styles.mainTitle}>Eloise Robert</h1>
        <p className={styles.subtitle}>Développeuse Web & Mobile</p>
      </div>
      
      {/* PARTIE DROITE QUI DÉFILE */}
      <div className={styles.rightContent}>
        <section className={styles.section}>
          <h2>À propos de moi</h2>
          <p>
            Je m'appelle Eloise Robert, j'ai 19 ans. 
            Je suis en formation à la Fabrique Numérique depuis le mois d'octobre, 
            dans le but d'obtenir mon titre professionnel de développeur web et web mobile.
            Par la suite, après ma formation, j'aimerais devenir développeuse indépendante.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Mes compétences</h2>
          <div className={styles.skillsGrid}>
            <span>HTML</span> <span>CSS</span> <span>JS</span> 
            <span>React.js</span> <span>Node.js</span> <span>Next.js</span> <span>PHP</span>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Mes Soft-Skills</h2>
          <ul className={styles.softSkillsList}>
            <li>Curieuse</li>
            <li>Ponctuelle</li>
            <li>Passionnée</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>Mes projets</h2>
          <div className={styles.projectCard}>
            <h3>FleurdePau</h3>
            <Link href="https://fleurdepau.fr" target="_blank" rel="noopener noreferrer">
              Visiter le site
            </Link>
          </div>
          <div className={styles.projectCard}>
            <h3>Caf'Thé</h3>
            <Link href="https://cafthe.vercel.app" target="_blank" rel="noopener noreferrer">
              Visiter le site
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
import { Container } from '../Container';
import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={styles.root}>
      <Container className={styles.inner}>
        <p>Loja Aurora · Desafio Técnico KODIE — IA e Automação</p>
        <p>Next.js → n8n → API Express → Google Gemini → Google Sheets</p>
      </Container>
    </footer>
  );
}

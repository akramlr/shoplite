import { useState } from "react";
import {
  Badge,
  Button,
  ConfirmDialog,
  EmptyState,
  ErrorMessage,
  Input,
  Modal,
  Pagination,
  Price,
  QuantitySelector,
  RatingStars,
  Select,
  Skeleton,
  Spinner,
  Stepper,
} from "../components/ui";
import { usePageTitle } from "../utils/usePageTitle";
import styles from "./Pages.module.css";

export default function DevUiPage() {
  usePageTitle("Bibliothèque UI");
  const [text, setText] = useState("");
  const [select, setSelect] = useState("a");
  const [qty, setQty] = useState(2);
  const [page, setPage] = useState(2);
  const [etape, setEtape] = useState(1);
  const [modalOuverte, setModalOuverte] = useState(false);
  const [confirmOuverte, setConfirmOuverte] = useState(false);

  return (
    <div className="container">
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Bibliothèque UI (/dev/ui)</h1>
          <p className={styles.subtitle}>
            Composants génériques de <code>components/ui</code> (sans Redux ni routeur).
          </p>
        </div>
      </div>

      <section className={styles.uiSection}>
        <h2 className={styles.sectionTitle}>Button</h2>
        <div className={styles.uiRow}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className={styles.uiRow}>
          <Button size="sm">Petit</Button>
          <Button size="md">Moyen</Button>
          <Button size="lg">Grand</Button>
        </div>
      </section>

      <section className={styles.uiSection}>
        <h2 className={styles.sectionTitle}>Input &amp; Select</h2>
        <div style={{ display: "grid", gap: "var(--space-4)", maxWidth: 420 }}>
          <Input
            label="Nom"
            name="demo-nom"
            placeholder="Votre nom"
            value={text}
            onChange={(e) => setText(e.target.value)}
            helper="Texte d'aide"
          />
          <Input
            label="Téléphone"
            name="demo-tel"
            value="0123"
            onChange={() => {}}
            error="Numéro invalide (format : 06XXXXXXXX)"
          />
          <Select
            label="Catégorie"
            options={[
              { value: "a", label: "Maroquinerie" },
              { value: "b", label: "Céramique" },
              { value: "c", label: "Textile" },
            ]}
            value={select}
            onChange={(e) => setSelect(e.target.value)}
          />
        </div>
      </section>

      <section className={styles.uiSection}>
        <h2 className={styles.sectionTitle}>QuantitySelector, Badge, Price, RatingStars</h2>
        <div className={styles.uiRow}>
          <QuantitySelector value={qty} min={1} max={5} onChange={setQty} />
          <Badge color="primary">Nouveau</Badge>
          <Badge color="alert">Rupture</Badge>
          <Badge color="success">En stock</Badge>
          <Badge color="warning">Stock faible</Badge>
          <Badge color="neutral">Archive</Badge>
        </div>
        <div className={styles.uiRow}>
          <Price centimes={24900} size="sm" />
          <Price centimes={24900} size="md" />
          <Price centimes={34900} size="md" barre />
          <Price centimes={155070} size="lg" />
        </div>
        <div className={styles.uiRow}>
          <RatingStars note={5} nbAvis={12} showValue />
          <RatingStars note={4.5} nbAvis={38} showValue />
          <RatingStars note={3.2} nbAvis={9} showValue />
          <RatingStars note={1} nbAvis={2} />
        </div>
      </section>

      <section className={styles.uiSection}>
        <h2 className={styles.sectionTitle}>Modal &amp; ConfirmDialog</h2>
        <div className={styles.uiRow}>
          <Button onClick={() => setModalOuverte(true)}>Ouvrir Modal</Button>
          <Button variant="danger" onClick={() => setConfirmOuverte(true)}>
            Ouvrir ConfirmDialog
          </Button>
        </div>
        <Modal
          ouverte={modalOuverte}
          titre="Exemple de fenêtre modale"
          onFermer={() => setModalOuverte(false)}
        >
          <p>Utilisez Échap ou cliquez en dehors pour fermer.</p>
        </Modal>
        <ConfirmDialog
          ouverte={confirmOuverte}
          message="Voulez-vous vraiment supprimer cet élément ?"
          onConfirmer={() => setConfirmOuverte(false)}
          onAnnuler={() => setConfirmOuverte(false)}
        />
      </section>

      <section className={styles.uiSection}>
        <h2 className={styles.sectionTitle}>Spinner &amp; Skeleton</h2>
        <div className={styles.uiRow}>
          <Spinner taille="sm" />
          <Spinner taille="md" />
          <Spinner taille="lg" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "var(--space-4)" }}>
          <Skeleton forme="card" />
          <Skeleton lignes={4} />
        </div>
      </section>

      <section className={styles.uiSection}>
        <h2 className={styles.sectionTitle}>EmptyState &amp; ErrorMessage</h2>
        <EmptyState
          titre="Aucun résultat"
          message="Exemple d'état vide illustré."
          action={<Button variant="secondary">Réinitialiser</Button>}
        />
        <ErrorMessage message="Impossible de joindre le serveur." onRetry={() => {}} />
      </section>

      <section className={styles.uiSection}>
        <h2 className={styles.sectionTitle}>Pagination &amp; Stepper</h2>
        <Pagination page={page} totalPages={5} onChange={setPage} />
        <Stepper etapes={["Livraison", "Paiement", "Vérification"]} etapeCourante={etape} />
        <div className={styles.uiRow}>
          <Button variant="secondary" size="sm" onClick={() => setEtape((e) => Math.max(0, e - 1))}>
            Précédent
          </Button>
          <Button size="sm" onClick={() => setEtape((e) => Math.min(2, e + 1))}>
            Suivant
          </Button>
        </div>
      </section>
    </div>
  );
}

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Button, ErrorMessage, Skeleton } from "../../components/ui";
import StatCard from "../../features/admin/StatCard";
import {
  selectChiffreAffaires,
  selectNombreCommandes,
  selectPanierMoyen,
  selectProduitsEnRupture,
} from "../../features/orders/ordersSelectors";
import { fetchToutesCommandes } from "../../features/orders/ordersSlice";
import { fetchTousProduitsAdmin } from "../../features/products/productsSlice";
import OrdersTable from "../../features/admin/OrdersTable";
import { formatPrix } from "../../utils/formatPrix";
import { usePageTitle } from "../../utils/usePageTitle";
import AdminNav from "./AdminNav";
import styles from "../Pages.module.css";

export default function AdminDashboardPage() {
  usePageTitle("Administration");
  const dispatch = useDispatch();

  const ordersStatut = useSelector((state) => state.orders.adminStatut);
  const ordersErreur = useSelector((state) => state.orders.adminErreur);
  const orders = useSelector((state) => state.orders.adminItems);
  const productsStatut = useSelector((state) => state.products.adminStatut);
  const productsErreur = useSelector((state) => state.products.adminErreur);

  const ca = useSelector(selectChiffreAffaires);
  const nbCommandes = useSelector(selectNombreCommandes);
  const panierMoyen = useSelector(selectPanierMoyen);
  const enRupture = useSelector(selectProduitsEnRupture);

  useEffect(() => {
    dispatch(fetchToutesCommandes());
    dispatch(fetchTousProduitsAdmin());
  }, [dispatch]);

  const chargement = ordersStatut === "loading" || productsStatut === "loading";
  const erreur = ordersErreur || productsErreur;

  return (
    <div className="container">
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Tableau de bord</h1>
        <Link to="/admin/produits/nouveau">
          <Button>+ Ajouter un produit</Button>
        </Link>
      </div>

      <AdminNav />

      {erreur ? (
        <ErrorMessage
          message={erreur}
          onRetry={() => {
            dispatch(fetchToutesCommandes());
            dispatch(fetchTousProduitsAdmin());
          }}
        />
      ) : chargement ? (
        <Skeleton lignes={4} height={90} />
      ) : (
        <>
          <div className={styles.statsGrid}>
            <StatCard
              titre="Chiffre d'affaires"
              valeur={formatPrix(ca)}
              icone="MAD"
              hint="Commandes non annulées"
            />
            <StatCard
              titre="Nombre de commandes"
              valeur={nbCommandes}
              icone="📦"
              hint="Toutes périodes"
            />
            <StatCard
              titre="Panier moyen"
              valeur={formatPrix(panierMoyen)}
              icone="▤"
              hint="Hors commandes annulées"
            />
            <StatCard
              titre="Produits en rupture"
              valeur={enRupture}
              icone="!"
              hint="Stock égal à 0"
            />
          </div>

          <section>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Dernières commandes</h2>
              <Link to="/admin/commandes">Gérer toutes les commandes →</Link>
            </div>
            <OrdersTable commandes={orders.slice(0, 5)} />
          </section>
        </>
      )}
    </div>
  );
}

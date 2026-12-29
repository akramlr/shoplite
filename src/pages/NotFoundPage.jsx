import { Link } from "react-router-dom";
import { Button, EmptyState } from "../components/ui";
import { usePageTitle } from "../utils/usePageTitle";

export default function NotFoundPage() {
  usePageTitle("Page introuvable");
  return (
    <div className="container">
      <EmptyState
        icone="404"
        titre="Page introuvable"
        message="L'adresse que vous avez demandée n'existe pas ou a été déplacée."
        action={
          <Link to="/">
            <Button>Retour à l&apos;accueil</Button>
          </Link>
        }
      />
    </div>
  );
}

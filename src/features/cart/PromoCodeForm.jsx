import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Input } from "../../components/ui";
import { afficherToast } from "../ui/uiSlice";
import { selectPromo, selectPromoErreur, selectPromoStatut } from "./cartSelectors";
import { retirerPromo, verifierCodePromo } from "./cartSlice";
import styles from "./PromoCodeForm.module.css";

export default function PromoCodeForm() {
  const dispatch = useDispatch();
  const promo = useSelector(selectPromo);
  const statut = useSelector(selectPromoStatut);
  const erreur = useSelector(selectPromoErreur);
  const [code, setCode] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await dispatch(verifierCodePromo(code));
    if (verifierCodePromo.fulfilled.match(res)) {
      setCode("");
      dispatch(
        afficherToast({
          type: "succes",
          message: `Code ${res.payload.code} appliqué (−${res.payload.pourcentage} %)`,
        })
      );
    }
  }

  if (promo) {
    return (
      <div className={styles.applied}>
        <span>
          Code {promo.code} (−{promo.pourcentage} %)
        </span>
        <button
          type="button"
          className={styles.removeLink}
          onClick={() => dispatch(retirerPromo())}
        >
          Retirer
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.row}>
        <div className={styles.inputWrap}>
          <Input
            name="promo"
            aria-label="Code promo"
            placeholder="Code promo (ex: ETUDIANT10)"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            error={erreur}
          />
        </div>
        <Button type="submit" variant="secondary" loading={statut === "loading"}>
          Appliquer
        </Button>
      </div>
    </form>
  );
}

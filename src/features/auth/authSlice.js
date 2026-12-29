import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { requete } from "../../app/api";

function nettoyerUtilisateur(user) {
  if (!user) return null;
  const { id, nom, email, role } = user;
  return { id, nom, email, role };
}

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const emailNormalise = String(email ?? "").trim().toLowerCase();
      const { donnees } = await requete(`/users?email=${encodeURIComponent(emailNormalise)}`);
      const user = donnees?.[0];
      if (!user || user.password !== password) {
        return rejectWithValue("Email ou mot de passe incorrect.");
      }
      return nettoyerUtilisateur(user);
    } catch (e) {
      return rejectWithValue(e.message || "Erreur de connexion.");
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async ({ nom, email, password }, { rejectWithValue }) => {
    try {
      const emailNormalise = String(email ?? "").trim().toLowerCase();
      const { donnees: existants } = await requete(
        `/users?email=${encodeURIComponent(emailNormalise)}`
      );
      if (existants && existants.length > 0) {
        return rejectWithValue("Un compte existe déjà avec cette adresse email.");
      }
      const { donnees: cree } = await requete("/users", {
        method: "POST",
        body: JSON.stringify({
          nom: String(nom ?? "").trim(),
          email: emailNormalise,
          password,
          role: "client",
        }),
      });
      return nettoyerUtilisateur(cree);
    } catch (e) {
      return rejectWithValue(e.message || "Erreur lors de l'inscription.");
    }
  }
);

export const mettreAJourProfil = createAsyncThunk(
  "auth/mettreAJourProfil",
  async ({ id, nom, email }, { rejectWithValue }) => {
    try {
      const emailNormalise = String(email ?? "").trim().toLowerCase();
      const { donnees: existants } = await requete(
        `/users?email=${encodeURIComponent(emailNormalise)}`
      );
      if (existants.some((u) => String(u.id) !== String(id))) {
        return rejectWithValue("Cette adresse email est déjà utilisée par un autre compte.");
      }
      const { donnees: maj } = await requete(`/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify({
          nom: String(nom ?? "").trim(),
          email: emailNormalise,
        }),
      });
      return nettoyerUtilisateur(maj);
    } catch (e) {
      return rejectWithValue(e.message || "Impossible de mettre à jour le profil.");
    }
  }
);

const initialState = {
  user: null,
  statut: "idle",
  erreur: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.statut = "idle";
      state.erreur = null;
    },
    effacerErreurAuth(state) {
      state.erreur = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })
      .addCase(register.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.user = action.payload;
      })
      .addCase(register.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })
      .addCase(mettreAJourProfil.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(mettreAJourProfil.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.user = action.payload;
      })
      .addCase(mettreAJourProfil.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      });
  },
});

export const { logout, effacerErreurAuth } = authSlice.actions;
export default authSlice.reducer;

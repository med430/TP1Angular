//la forme de l'ulitsateur connecté
// interface : décrit la forme d'un objet ( quels champs , quels types) sans code
export interface ConnectedUser {
  id: number;
  email: string;
  token: string;
}

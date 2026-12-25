// Lecture et écriture dans localStorage, utilisées uniquement par les services.
// Le try/catch évite un plantage si le stockage est bloqué ou son contenu illisible.

export function lire<T>(cle: string): T[] {
  try {
    const contenu = JSON.parse(localStorage.getItem(cle) ?? '[]');
    return Array.isArray(contenu) ? contenu : [];
  } catch {
    return [];
  }
}

export function ecrire<T>(cle: string, liste: T[]) {
  try {
    localStorage.setItem(cle, JSON.stringify(liste));
  } catch {
    // stockage indisponible : l'application continue sans sauvegarde
  }
}

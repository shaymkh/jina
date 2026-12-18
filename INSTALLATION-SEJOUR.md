# JINA Trip — Mon séjour au Maroc

Depuis le dossier du projet :

```bash
cd ~/Documents/jina
cp src/App.jsx src/App.jsx.backup-sejour
unzip -o ~/Downloads/jina-mon-sejour.zip
```

Cette archive est basée sur App.jsx de jina-plages-activites-evenements.zip (14 catégories, section À la une et navigation Carte interactive). Si tu as modifié App.jsx depuis, compare avec ta sauvegarde avant de remplacer.

La nouvelle page sauvegarde un seul séjour par navigateur (localStorage, clé jina-sejour-v1). Les informations ne sont pas synchronisées entre appareils et il ne s'agit pas encore d'un compte utilisateur. Les favoris et le carnet sont renseignés manuellement. Le budget n'effectue aucune conversion de devises. Pour exporter le carnet, utiliser le menu PDF de la fenêtre d'impression. Aucun nouveau paquet à installer.

Les fonctions IA, l'adaptation à la météo, la collaboration en groupe et la carte du parcours seront des développements ultérieurs. Les autres rubriques et leurs données ne sont pas modifiées.

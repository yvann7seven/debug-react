# Compte rendu de débogage React

## Environnement

- Application locale : `http://127.0.0.1:5173/`
- Extension React Developer Tools déjà présente dans Chrome.
- Arborescence inspectée dans l’onglet **Components** de DevTools.

## Défauts observés et corrections

### 1. Prop incorrecte — `CountBadge`

- **Observation DevTools :** `CountBadge` avait la prop `count: 0`; la prop `value` attendue par le composant était absente. La page affichait `Valeur reçue par CountBadge : undefined`.
- **Cause :** l’appelant envoyait `count`, alors que `CountBadge` déstructure `value`.
- **Correction :** transmettre `value={count}`. Après correction, la valeur affichée suit le compteur.

### 2. Mutation d’état — `ActivityLog`

- **Observation DevTools :** après « Ajouter une entrée », l’arbre sélectionné `ActivityLog` exposait `events: ["Entrée 1"]`, tandis que la page affichait encore « Aucune entrée pour le moment ».
- **Cause :** `events.push(...)` mutait le tableau existant, puis `setEvents(events)` renvoyait la même référence. React ne détectait pas de nouvel état et ne rendait pas la liste.
- **Correction :** mise à jour fonctionnelle immuable avec `setEvents(currentEvents => [...currentEvents, ...])`.

### 3. Dépendance d’effet manquante — `CountSummary`

- **Observation DevTools :** après incrémentation, `CountSummary` affichait les props `count: 1` et `multiplier: 2`, mais son hook State restait à `0`; la page montrait `1 × 2 = 0`.
- **Cause :** l’effet qui recalcule `total` ne dépendait que de `multiplier`, donc ne se relançait pas quand `count` changeait.
- **Correction :** ajouter `count` aux dépendances de l’effet (`[count, multiplier]`). La formule affichée est maintenant recalculée à chaque changement de l’un ou l’autre.

## Diagnostic assisté par IA

**Message envoyé à l’assistant**

> Voici le code concerné :
>
> ```jsx
> const [events, setEvents] = useState([]);
> function addEvent() {
>   events.push(`Entrée ${events.length + 1}`);
>   setEvents(events);
> }
> ```
>
> Après le clic, React Developer Tools montre `ActivityLog` avec `events: ["Entrée 1"]`, mais l’interface affiche toujours « Aucune entrée pour le moment ». Pourquoi l’écran ne se met-il pas à jour et quelle correction recommandes-tu ?

**Réponse de l’assistant**

> `push` modifie le tableau d’état existant, puis `setEvents` reçoit cette même référence. React compare l’ancien et le nouvel état (notamment avec `Object.is`) et peut donc ignorer la mise à jour, sans déclencher de nouveau rendu. Crée un nouveau tableau avec la fonction de mise à jour, par exemple `setEvents(current => [...current, \`Entrée ${current.length + 1}\`])`, afin de préserver l’immutabilité et de rendre le changement observable.

**Comparaison avec React DevTools :** l’explication correspond à l’observation : DevTools affichait déjà l’entrée dans la prop `events`, tandis que le rendu restait inchangé. J’ai remplacé la mutation par une mise à jour fonctionnelle qui crée un nouveau tableau, ce qui résout la cause au lieu de forcer un rendu.

La page [ai-diagnostic.html](./ai-diagnostic.html) présente l’échange sous forme de fiche visuelle; sa capture d’écran a été réalisée dans le navigateur.

## Vérification après correction

Le build de production a réussi. Le parcours manuel après correction a confirmé que :

1. `CountBadge` affiche la valeur du compteur.
2. Chaque clic sur « Ajouter une entrée » ajoute une ligne visible.
3. Le résumé reste égal au produit du compteur et du multiplicateur après chaque changement.

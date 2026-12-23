// Historique des versions affiché dans la popup accessible depuis le numéro de version
// (en haut à droite du bandeau). À mettre à jour à chaque nouvelle version publiée — ajouter
// une entrée en tête de tableau (ordre décroissant, la plus récente en premier).
const APP_VERSION_HISTORY = [
  { v: '0.2.86', items: [
    "Factures : RIB complet (clé incluse) et plus de mention « Ce devis est valable … »",
    "Avancement : l'onglet s'ouvre sur les commandes finies non facturées",
    "Liste des commandes : colonnes N° Projet et Client retirées",
    "Menu de gauche : les modules sans accès sont masqués",
  ]},
  { v: '0.2.85', items: [
    "Lettrage DST : chaque lettre peut être déplacée horizontalement (souris ou flèches)",
    "Devis : bouton Suivi devis / Axonaut (absents d'Axonaut, commandes non facturées, devis sans suite)",
    "Devis : les factures Axonaut sont détectées automatiquement et un devis facturé n'est plus écrasé",
    "Mail : Créer le devis préremplit les lignes, la livraison, le commentaire de commande et classe les images en fabrication",
  ]},
  { v: '0.2.84', items: [
    "Lettrage DST : alphabets avec minuscules, accents et écriture penchée",
    "Casaque : à l'import Excel, chaque vignette va sur la bonne ligne ; un réimport corrige les vignettes mal placées",
  ]},
  { v: '0.2.83', items: [
    "Nouveau module Lettrage DST : un texte composé avec les lettres d'un programme alphabet, hauteur et zone réglables",
    "Devis : le numéro vient d'Axonaut ; le devis y est créé et mis à jour, puis la commande et la facture liées sont créées à la facturation",
    "Achats Textiles : regroupement par fournisseur, client et commande, avec les seules tailles (une par ligne)",
    "Mail : propositions d'adresses à la saisie, pièces jointes plus rapides à ouvrir, copier/coller vers un devis entre deux fenêtres",
    "Dossiers Fabrication / Demande de prix : autorisation conservée d'un lancement à l'autre",
  ]},
  { v: '0.2.82', items: [
    "Devis : les lignes se déplacent à la souris (poignée ⠿)",
    "Mail : correction du copier/coller d'une pièce jointe vers un devis",
    "Douchette : un code bipé alors que le bon de fabrication est affiché dans sa fenêtre PDF valide bien la ligne",
    "Commande : bouton « 🚚 Valider l'expédition » dans les détails de la commande",
    "Bon de fabrication : un nom de société trop long passe à la ligne au lieu de recouvrir le QR code",
  ]},
  { v: '0.2.81', items: [
    "Mail : bouton « 📋 Copier » sur une pièce jointe, puis « 📋 Coller » dans un devis (documents Fabrication / Demande de prix)",
    "Achats Textiles : ligne du devis (tailles, quantités) sous chaque achat, et PDF des achats par fournisseur puis par client",
    "Nouveau client : choix Particulier / Société (SIRET et TVA désactivés pour un particulier), type Client par défaut, plusieurs contacts",
    "Devis : « 📋 Coller une adresse » pour l'adresse de livraison",
    "Articles : champ « Affectation » dans la fiche article",
    "Photos (iPhone) : onglet « Photo libre » avec dossiers, affichage, vidéos et suppression avec confirmation",
  ]},
  { v: '0.2.80', items: [
    "Avancement : après « Facturer dans Axonaut », retour sur l'onglet Avancement pour facturer les commandes suivantes",
  ]},
  { v: '0.2.79', items: [
    "Articles : nouvel onglet « Tableau » (tous les articles, vignette, tri, filtres, modification groupée)",
    "Articles : colonne « Utilisé dans » (D devis, C commande, F facture, ou « jamais »)",
    "Articles : colonne « Affectation » (champ personnalisé Axonaut), modifiable en groupe",
    "Articles : Axonaut ne permettant pas la suppression, l'article est désactivé et préfixé « S- »",
    "Mail : ouverture des messages plus fiable et plus rapide, aperçu des PDF sans les enregistrer",
  ]},
  { v: '0.2.78', items: [
    "Achats : commande partielle et réception partielle — quantités « Commandé » et « Reçu » dans la fiche commande et dans l'onglet des achats, avec filtre « Partiels »",
    "Onglet des achats : l'état se change directement dans la liste",
    "« Achats matières » est renommé « Achats Textiles »",
  ]},
  { v: '0.2.77', items: [
    "Devis : le suivi des ouvertures et acceptations en ligne est relevé moins souvent (devis en attente de réponse, toutes les 10 minutes) pour ne plus dépasser le quota gratuit Cloudflare (« Échec : serveur de suivi : HTTP 500 »)",
    "Devis : message d'erreur explicite quand le quota Cloudflare est dépassé (envoyer alors avec le PDF seul)",
  ]},
  { v: '0.2.76', items: [
    "Mail : nouveau groupe « 📦 Commandes à traiter » et bouton « 📦 Commande » pour y placer un mail",
    "Avancement : bouton « Facturer dans Axonaut » sur la ligne de commande, actif après validation de l'expédition",
    "Avancement : filtres « Commandes finies non facturées » et « Commandes finies facturées »",
    "Gestion Commande : bouton « Tout déplier / Tout replier » dans l'onglet Commande",
  ]},
  { v: '0.2.75', items: [
    "Gestion Commande : nouvel onglet « Besoins matière » — stocks d'éléments (rouleaux, sachets), nomenclature par article avec suggestion des références, réservation à la validation en commande, déduction à la validation de la fabrication, alertes de stock limite par mail et dans l'application",
    "Devis : avertissement si le besoin matière n'est pas réalisable (sans rien déduire)",
    "Scan d'un QR code (téléphone associé ou douchette, depuis n'importe quel module) : la fenêtre passe au premier plan et la commande s'ouvre dans Gestion Commande",
    "Mail : « Créer le devis » reste sur le mail en cours",
    "Correctif : après un scan, les filtres et boutons du haut de l'onglet Commande pouvaient ne plus être cliquables",
  ]},
  { v: '0.2.74', items: [
    "Gestion Commande : l'état d'achat matière (À commander, En commande, Reçu, Vérifié) et le fournisseur s'affichent sur chaque ligne de la commande concernée",
    "Gestion Commande : les boutons « Actualiser » indiquent « Actualisation… » puis « ✔ Actualisé » (ou « ⚠ Échec »)",
    "Avancement : une commande n'est « finie » que si toutes ses lignes sont validées et que l'expédition a été bipée",
    "Bon de fabrication : QR codes plus grands et plus simples, lecture de la photo plus tolérante sur le téléphone (copier mobile/scan.html dans pb_public)",
    "Correctif : envoi d'un devis avec pièces jointes (erreur ERR_INVALID_URL à la création du PDF)",
  ]},
  { v: '0.2.73', items: [
    "Gestion Commande : section « Achats matières » dans le détail d'une commande — tableau des lignes avec case « Achat », état (À commander, En commande, Reçu, Vérifié), fournisseur et date ; ces achats ont leur QR code sur le bon de fabrication (un bip = état suivant, douchette ou téléphone)",
    "Gestion Commande : nouvel onglet « 🛒 Achats matières » listant les achats de toutes les commandes avec leur état et leur date",
    "Gestion Commande : nouvel onglet « 📈 Avancement » — commandes en cours / finies avec leurs lignes à valider, date du bip de chaque ligne, dernier bip et expédition ; tri par commande, client ou dernier bip",
    "Gestion Commande : champ « Commentaire de la commande », affiché au-dessus des lignes et sur le bon de fabrication",
    "Gestion Commande : documents de fabrication déposables dans la commande et affichés en vignettes ; correction des devis et commandes en double dans les listes",
    "Recherche / Éditeur : case « Corbeille NAS », colonnes réglables à la souris, menu clic droit « Ouvrir le dossier »",
    "Gestion Casaque : curseur d'attente à l'ouverture d'une casaque déjà faite",
    "Gérer les utilisateurs : droits « Onglet Avancement » et « Onglet Achats matières » (à accorder aux utilisateurs concernés)",
  ]},
  { v: '0.2.72', items: [
    "Gestion Casaque : réouverture d'un montage déjà créé beaucoup plus rapide (programmes téléchargés en parallèle, sans doublons)",
  ]},
  { v: '0.2.71', items: [
    "Gestion Casaque : l'icône 🧵 « Créer le programme de broderie » a un cadre vert quand les programmes de la casaque sont faits (« Programme généré » coché)",
    "Gestion Casaque, onglet Fabrication : la colonne « Programmes disponibles » reste en haut de l'écran pendant le défilement",
  ]},
  { v: '0.2.70', items: [
    "Articles : bouton « ⧉ Dupliquer » — crée une copie de l'article (avec sa vignette) puis l'ouvre pour modification",
    "Articles : bouton « 🗑 Supprimer » — supprime l'article d'Axonaut (ou propose de le désactiver si Axonaut refuse)",
    "Statistiques : tableau « Articles vendus par client », avec cases à cocher et total de la sélection en haut du tableau",
    "Devis : commentaires du client (Axonaut) et notes de prospection affichés sous l'objet du devis, à l'écran seulement",
    "Mails : correction de la fenêtre « Répondre » (impossible à fermer, boutons Signature et Envoyer sans effet)",
  ]},
  { v: '0.2.69', items: [
    "Gestion Commande : quantité validée par ligne dans la fiche commande (ex. 5 / 12) ; seule la case à cocher valide une ligne (plus le clic sur le texte)",
    "Gestion Commande : nouvelle colonne « Avancement » dans la liste des commandes (barre, pourcentage et quantités validées)",
    "Gestion Commande : dans le détail d'une facture, titres de section plus grands, en gras et en couleur, avec le nombre d'articles et le total HT de la section",
    "Devis : bouton « ✕ Refusé » aussi sur les brouillons, comme dans Axonaut",
    "Devis : chaque titre de section affiche son nombre d'articles, mis à jour pendant la saisie",
    "Aperçu des documents (devis et Gestion Commande) : fenêtre déplaçable et redimensionnable, et bouton « 🖥 Fenêtre séparée » pour l'ouvrir dans une vraie fenêtre à mettre sur un autre écran",
  ]},
  { v: '0.2.68', items: [
    "Prospection : chaque échange de l'historique d'un prospect peut être modifié (✏️ date, type, résultat, note) ou supprimé (🗑)",
    "Articles : « ➕ Nouvelle catégorie… » ajoute la catégorie tout de suite à la liste et la sélectionne dans la fiche ; après l'enregistrement, l'appli vérifie qu'Axonaut l'a bien gardée",
  ]},
  { v: '0.2.67', items: [
    "Facturation partielle : bouton « 🧾 Facturation partielle » (fiche commande de Gestion Commande et devis) — choix des quantités à facturer ligne par ligne, puis « Facturer le reste » ; liste des factures partielles et reste à facturer dans le devis",
    "Gestion Commande : la zone du haut de l'onglet Commande reste fixe, seule la liste défile",
  ]},
  { v: '0.2.66', items: [
    "Prospection : recherche par département, avec distance maximale depuis l'atelier — une seule liste triée par distance, filtrable par type (mairies, associations, commerces, entreprises, autres), par texte et par distance",
    "Prospection : case « 🐴 Monde équestre » — centres équestres, écuries, haras, pensions, éleveurs, maréchaux et selleries, classés par famille avec un filtre par famille",
    "Prospection : Google Maps dans le suivi des appels — téléphone, site web et note Google d'une fiche, ou de toute la liste en un clic (clé Google à saisir dans « ⚙ Google »)",
    "Prospection : le bouton « Nouveau prospect » ouvre un formulaire de saisie",
    "Prospection : les mairies cochées peuvent être ajoutées au suivi et exportées",
  ]},
  { v: '0.2.65', items: [
    "Prospection : nouvel onglet « 📞 Suivi des appels » — liste des appels du jour (retards en rouge), fiche prospect avec appel en un clic, résultat de l'appel, note, prochaine relance proposée automatiquement et historique des échanges",
    "Prospection : bouton « ＋ Suivi » sur les résultats de recherche (et les mairies), import Excel / CSV, export Excel, argumentaire d'appel, création du client dans Axonaut quand le prospect est gagné",
    "Prospection : liens LinkedIn dans chaque fiche (personnes de la structure, page entreprise, interlocuteur) et champ pour enregistrer son profil",
    "Prospection : pour partager le suivi entre les postes, importer pocketbase/collection-prospects.json dans PocketBase (sinon enregistré sur le poste)",
    "Nouveau module FilTrace 🪡 : image, texte ou modèle → fichier de broderie (DST, PES, JEF, EXP, VP3)",
    "FilTrace : fils de liaison à couper (au lieu de points cousus), chaque forme terminée avant de passer à la suivante, réglages des points de dessous et du sens de broderie, type de point conservé quand on change un réglage",
    "FilTrace : mode « Par forme » — réglages, coupe-fil et couleur pour chaque forme, regroupement des formes qui ont les mêmes réglages",
    "FilTrace : palette de couleurs toujours visible sur l'aperçu, avec ajout de couleurs (+ ou nuancier) gardées d'une séance à l'autre",
    "Clients : fiche client complète (identité, adresses, contacts, chiffre d'affaires, factures en attente, devis, historique) et « Préparer une relance » des factures non réglées",
    "Email : les liens dans les mails s'ouvrent (pages web dans le navigateur, adresses mail dans « Nouveau message ») ; « Écrire » depuis la fiche d'un client",
  ]},
  { v: '0.2.64', items: [
    "Email : Répondre, Répondre à tous, Transférer et « ✏️ Nouveau message » (pièces jointes, signature, message d'origine cité) — la réponse reste dans la même conversation Gmail / Spark",
    "Email : sélection de plusieurs mails (Ctrl+clic, Maj+clic, clic sur l'avatar, Ctrl+A) pour les supprimer, déplacer, marquer lus / non lus, épingler ou imprimer ensemble",
    "Email : ouverture des mails beaucoup plus rapide (pièces jointes téléchargées au clic, mail préchargé au survol) et suppression instantanée ; en-tête du mail fixe en haut",
    "Factures : bouton « ✉️ Relance » — mail de relance prêt à envoyer pour les factures non réglées d'un client (tableau, échéances, retards, liens vers les factures)",
    "Factures : les sections apparaissent dans le détail d'une facture",
    "Facturation : contrôle de la TVA selon le client — entreprise de l'UE avec n° de TVA ou client hors UE : facture HT (TVA 0 %) avec la mention légale",
    "Statistiques : factures non réglées par client, avec la liste des factures du client choisi",
    "Clic droit : Copier / Couper / Coller dans toute l'appli, et propositions du correcteur orthographique (en français)",
  ]},
  { v: '0.2.63', items: [
    "Bon de fabrication : QR codes de scan — « Commande » sous la date (ouvre la commande sur l'ordinateur), « Valider » sur chaque ligne (fabrication terminée) et « Expédition » en bas",
    "Gestion Commande : bouton « 🔫 Scanner » et prise en charge des douchettes 2D (même réglées en clavier QWERTY) — lignes cochées, expédition notée (🚚, heure et personne), bandeau et bip de confirmation",
    "Téléphone : page de scan (à déposer sur le serveur à côté de la page photos) ouverte par l'appareil photo, connexion avec l'identifiant de l'appli ; un téléphone peut être associé à un ordinateur pour y ouvrir la commande bipée",
    "Email : épingler / désépingler un mail (bouton dans le mail ouvert, 📌 dans la liste) — épingle partagée avec Gmail et Spark, les épinglés restent en haut",
  ]},
  { v: '0.2.62', items: [
    "Email : les dossiers se réordonnent par glisser-déposer (ordre mémorisé sur le poste, lien « ↺ Ordre d'origine » pour revenir à l'ordre de Gmail)",
  ]},
  { v: '0.2.61', items: [
    "Devis : un produit ou un client modifié (module Articles, module Clients, autre fenêtre ou site Axonaut) est pris en compte sans relancer l'appli",
    "Clients : dans la fiche d'un client, choix du type Prospect / Client (passage dans les deux sens, vérifié auprès d'Axonaut)",
    "Gestion Commande : bouton « 🧾 Facturer dans Axonaut » dans la fiche d'une commande du module Devis (administrateurs), comme dans le devis",
    "Gestion Commande : bouton « 🚚 Bon de livraison » à côté du bon de fabrication — sans prix ni commentaire interne, avec un cadre de réception à signer",
    "Email : « Créer le devis » ne passe plus le mail en « Traité » — il reste « À traiter » jusqu'à ce que tu le marques traité",
    "Devis : le nom de la commande s'affiche après le numéro du devis, et un clic ouvre la commande dans Gestion Commande ; bouton « Supprimer la commande » retiré du devis ; bandeau « Modifier le devis » en double retiré",
  ]},
  { v: '0.2.60', items: [
    "Email : bouton « 🖨️ Imprimer » (et Ctrl+P) sur un mail ouvert, et sur une demande pour imprimer toute la conversation — en-tête (de, à, date, objet, pièces jointes) puis le contenu, boîte d'impression de Windows",
    "Devis : envoi par email avec des pièces jointes en plus du PDF — fichiers du poste (ou glissés / collés) et documents déjà rangés avec le devis",
    "Email : affichage des mails de nouveau rapide (la lecture de l'état des conversations ne bloque plus la boîte de réception)",
    "Bon de fabrication : les retours à la ligne de la description des lignes sont conservés",
  ]},
  { v: '0.2.59', items: [
    "Relancer l'appli alors qu'elle est déjà ouverte ouvre une nouvelle fenêtre qui partage les mêmes réglages (clé Axonaut, email, connexion, dossiers) — avant, la deuxième appli démarrait sans aucun réglage",
  ]},
  { v: '0.2.58', items: [
    "Statistiques : l'onglet prend toute la largeur de la fenêtre",
    "Statistiques : historique des factures Sage de 2020 à avril 2026 ajouté pour comparer les années — une couleur par année, et 2026 avant l'appli distinct des factures faites avec l'appli (barres empilées) ; 2020-2022 sans date, visibles seulement « Par année »",
  ]},
  { v: '0.2.57', items: [
    "Email : classement simplifié — un mail est sans classement, « 📥 À traiter » ou « ✅ Traité » (boutons réversibles) ; la section Demandes ne garde que « À traiter » et « Traitées »",
    "Email : icône 📥 / ✅ dans la liste des mails pour voir l'état de chaque mail (et de sa conversation)",
    "Email : un mail traité rangé dans un dossier sort des demandes traitées",
    "Créer le devis depuis un mail : en-tête seulement (client, objet, origine) avec le mail et ses pièces jointes dans les documents — plus de lignes proposées, plus de bouton « Créer la commande »",
  ]},
  { v: '0.2.56', items: [
    "Devis créé depuis un mail : « Tous les articles » par mot (ex. tous ceux qui contiennent « broderie », codes BROD… compris) pour choisir l'article Axonaut de chaque ligne",
    "Documents : bouton ⇄ pour passer un document de « Fabrication » en « Demande de prix » et inversement (module Devis et Gestion Commande, administrateurs)",
  ]},
  { v: '0.2.55', items: [
    "Email : gestion des demandes de prix et commandes — section « Demandes » (à traiter, sans réponse, à trier, traitées), conversations regroupées, client Axonaut retrouvé, états (nouveau, lu, en cours, traité, sans suite) enregistrés en libellés Gmail (visibles dans Spark)",
    "Email : sur chaque mail, boutons Demande de prix / Commande / Traité (réversibles) et « Créer le devis » ; « À trier » propose les mails qui ressemblent à une demande, avec traitement groupé",
    "Email : alerte « sans réponse » (délai réglable) et compteur des demandes à côté du module Email dans la colonne de gauche",
    "Email : pièces jointes affichées sous le mail, bouton « Supprimer » (et touche Suppr, corbeille au survol), liste des mails plus rapide",
    "Devis créé depuis un mail : client, objet, mails et pièces jointes repris ; lignes proposées d'après les bons de commande joints (CD0… + CD3…/CD4…, une ligne par variante) ou le texte du mail, avec plusieurs articles Axonaut proposés et mémorisation des corrections",
    "Gestion Commande : onglet « 📊 Statistiques » — chiffre d'affaires par mois, année ou dates choisies, pour un client ou tous, HT ou TTC, comparaison avec l'année précédente, détail par période et par client avec le reste dû",
    "Pense-bête : priorités ☆ / ⭐ importante / 🔴 urgente (en rouge), urgentes en tête de liste",
    "Casaques : import des vignettes posées sur la feuille Excel, libellé des couleurs complet, et choix de la colonne à utiliser quand une colonne manque (mémorisé)",
  ]},
  { v: '0.2.54', items: [
    "Gestion Commande : nouvel onglet « 💶 Factures » — liste des factures Axonaut (non réglées par défaut) avec filtres réglées / non réglées, dates, client, montant et numéro, détail de la facture à droite",
    "Factures : montants en HT et en TTC (ligne, total de la liste, reste dû) ; retard de paiement encadré en vert (< 15 jours), orange (15 à 30 jours) ou rouge (> 30 jours)",
    "Factures : envoi par mail (date, heure, destinataires, relances) et commande / devis liés à la facture",
    "Gestion Commande : l'ancien onglet Facture est supprimé ; l'onglet Devis contient maintenant le module Devis (retiré de la colonne de gauche)",
    "Devis : les devis Axonaut apparaissent dans la liste (étiquette « Axonaut ») avec consultation, PDF, bon de fabrication, documents, et « Reprendre dans le module »",
    "Nouveau module Articles : liste des articles Axonaut (recherche, catégorie, type, actifs / désactivés), modification et création d'un article (catégorie, type de produit, prix, TVA, prix d'achat…)",
    "Articles : gestion de la vignette (coller, déposer, choisir un fichier, supprimer), renommée automatiquement si le code article change",
  ]},
  { v: '0.2.53', items: [
    "Stock de Fil, Trouver couleur : le bouton 💧 Pipette s'affiche dès qu'une image est chargée, et reste actif pour cliquer plusieurs points d'affilée (clic hors du dessin pour l'arrêter)",
    "Stock de Fil, Trouver couleur : pour chaque Madeira proposé, indique s'il est en stock ; sinon, propose le fil en stock le plus proche (teinte, nombre de bobines, écart, emplacement 📍)",
  ]},
  { v: '0.2.52', items: [
    "Inventaire : bouton « 📄 Valeur du stock (comptable) » — PDF avec la valeur du stock textile (par catégorie) et du stock de fil (bobines pleines / incomplètes, prix et part de bobines pleines modifiables), total HT et annexes détaillées",
  ]},
  { v: '0.2.51', items: [
    "Nouveau module Clients : liste des clients ou des prospects Axonaut (au choix), recherche, création et modification des fiches (adresse, SIRET, TVA, code tiers, commentaires) et des contacts",
    "Fiche client : en tapant le nom (complet ou partiel), recherche de la société dans l'annuaire officiel des entreprises — tient compte du code postal et de la ville saisis — et remplissage automatique (SIRET, TVA intracommunautaire, adresse) ; alerte si le SIRET existe déjà dans Axonaut",
    "Devis : « Nouveau client » utilise cette fiche avec l'annuaire, et bouton « ✏️ Modifier » pour corriger la fiche du client choisi",
  ]},
  { v: '0.2.50', items: [
    "Devis : liste triée du plus récent (en haut) au plus ancien — date du devis, puis date de création, puis numéro",
  ]},
  { v: '0.2.49', items: [
    "Recherche / Éditeur : lecture complète des fichiers .RDE (Ricoma Chroma) — aperçu du dessin, points, couleurs, coupe-fils, fils Gunold — et enregistrement en .DST (identique à l'export de Chroma)",
    "Recherche / Éditeur : filtre .RDE et vignettes des fichiers .RDE dans l'explorateur",
    "Stock Fil : onglet « Gunold → Madeira » — saisis une référence Gunold Poly 40, l'appli donne la ou les références Madeira Polyneon 40 correspondantes avec le stock et l'emplacement",
  ]},
  { v: '0.2.48', items: [
    "Inventaire, « Prix manquants » : rien n'est coché d'avance (« Aucune » par défaut), les correspondances sûres sont signalées par ★",
    "Inventaire, « Prix manquants » : en validant un prix, la référence devient le texte qui a permis de trouver l'article (« WK 9109 » → WK9109, « Fruit of the Loom Iconic 195 » → Iconic 195) et le reste est ajouté à la note",
  ]},
  { v: '0.2.47', items: [
    "Devis : la liste se filtre par état (liste déroulante) puis par client (clients des devis de l'état choisi)",
    "Inventaire : bouton « 🔎 Prix manquants » — recherche le prix chez tous les fournisseurs (catalogues importés et TopTex) en essayant plusieurs écritures de la référence (espace retiré, marque retirée…), propositions à valider avant enregistrement",
    "Inventaire : bouton ⓘ dans la note pour les articles introuvables chez nos fournisseurs — liste des sites internet qui les proposent",
    "Documents de fabrication et de demande de prix : le bouton « 📋 Coller » accepte une image copiée (WhatsApp, capture d'écran) et des fichiers copiés dans l'Explorateur",
    "Page photo du téléphone : une commande reprise dans le module Devis n'apparaît plus en double",
  ]},
  { v: '0.2.46', items: [
    "Devis : reprise d'un devis ou d'une commande Axonaut dans le module Devis (bouton dans Gestion Commande) — la commande garde ses programmes, documents et commentaire, et la facture se rattache à la commande Axonaut d'origine",
    "Devis : l'œil de suivi (ouvertures par le client) se met à jour dans la liste — relève toutes les 2 minutes et au retour sur le module",
    "Devis : facture supprimée dans Axonaut détectée (étiquette « ⚠ facture supprimée » dans la liste) avec remise du devis à l'état « Commande » ; bouton administrateur « Annuler la facturation » après un avoir",
    "Devis : bouton « ↻ Actualiser » à côté de « Nouveau devis »",
  ]},
  { v: '0.2.45', items: [
    "Documents de fabrication et de demande de prix : dépôt et suppression réservés aux administrateurs (Gestion Commande et module Devis)",
    "Devis : liste plus compacte — couleur du cadre selon l'état (état affiché au survol), objet en entier, client et montant HT ; devis ouvert en gras sur fond de la couleur de son état",
    "Gestion Commande : clic sur le numéro d'une commande du module Devis pour ouvrir son devis dans le module Devis",
    "Devis : vignettes des produits dans les lignes, la recherche de produits et le PDF du devis",
    "Devis : onglet Informations sur deux colonnes (Client / Livraison, Production / Suivi client et Historique) ; totaux à droite des conditions",
  ]},
  { v: '0.2.44', items: [
    "Devis : carte « Production » dans l'onglet Informations — programmes à utiliser, documents de fabrication et de demande de prix, commentaire de la commande (mêmes données que Détails Commande dans Gestion Commande)",
    "Devis : copie de lignes — ⧉ dupliquer une ligne, sélection de plusieurs lignes pour les dupliquer, les supprimer ou les copier puis les coller dans un autre devis (copie possible aussi depuis un devis verrouillé)",
    "Chemins Dropbox valables sur tous les postes : « 📋 Copier le chemin » et « ↪ Aller à un chemin » dans Recherche / Éditeur ; les chemins Dropbox d'un autre poste (programmes des commandes compris) s'ouvrent sur la Dropbox du poste utilisé",
    "Programmes à utiliser (Gestion Commande et Devis) : bouton « 📋 Coller un chemin »",
  ]},
  { v: '0.2.43', items: [
    "Devis : suppression des devis et des commandes (sauf facturés), avec confirmation — nouveau droit « Supprimer des devis et commandes » (un brouillon sans numéro reste supprimable par ceux qui créent les devis)",
    "Gestion Commande : bouton « Supprimer la commande » dans Détails Commande pour les commandes du module Devis ; la commande disparaît aussi de la page photo du téléphone et le lien client est désactivé",
  ]},
  { v: '0.2.42', items: [
    "Devis : l'objet du devis s'affiche à côté du numéro (liste, en-tête, Gestion Commande, page photo du téléphone) et la recherche le trouve ; il est aussi ajouté à l'objet des emails d'envoi",
    "Bon de fabrication : nom du client en titre, objet du devis, bloc « Adresse de livraison » et titres de section du devis avant leurs lignes",
    "Gestion Commande : dans Détails Commande, l'adresse de livraison s'affiche sous le titre « Adresse de livraison » et les lignes sont regroupées sous les titres de section du devis",
  ]},
  { v: '0.2.41', items: [
    "Devis : PDF à la mise en page des devis Axonaut (en-tête de page, cadre client avec SIRET / TVA, titres de section, encadré des conditions de règlement, Bon pour accord, pied de page légal) — coordonnées et textes par défaut réglables",
    "Devis : un devis envoyé ou accepté se modifie avec « ✏️ Modifier » puis « ✔ Valider les modifications » (numéro de version, résumé dans l'historique) ; proposition de renvoyer le devis au client et de mettre à jour la commande",
    "Devis : la commande garde sa propre version validée (Gestion Commande, bon de fabrication, facture) tant qu'on ne choisit pas de la mettre à jour ; un devis renvoyé après accord demande au client d'accepter à nouveau en ligne",
    "Devis : fenêtre du devis en deux onglets — Informations (client, livraison, suivi, historique) / Lignes et conditions",
  ]},
  { v: '0.2.40', items: [
    "Nouveau module 📝 Devis : devis faits dans l'appli à partir des clients et produits Axonaut (présentation des lignes identique à Axonaut : description riche, prix d'achat, stock, marge, TVA), brouillons partagés entre les postes, numérotation à la suite d'Axonaut (réglable), historique de chaque devis",
    "Devis : PDF au logo de l'atelier (aperçu / enregistrement), adresse de livraison, statuts Brouillon → Envoyé → Accepté (= commande) → Facturé, lignes modifiables jusqu'à la facturation",
    "Devis : envoi par email depuis l'appli (Gmail du module Email), copie cachée à Axonaut, lien vers une page client pour consulter et accepter le devis en ligne, suivi des ouvertures",
    "Devis : bouton « Facturer dans Axonaut » — la facture est créée dans Axonaut avec les lignes du devis (la gestion des factures reste dans Axonaut)",
    "Gestion Commande : les commandes du module Devis apparaissent à côté des commandes Axonaut (badge « module »), avec détails, bon de fabrication, documents, photos et étiquettes",
  ]},
  { v: '0.2.39', items: [
    "Correction : après une boîte de confirmation ou un passage par Axonaut / Fournisseurs, il arrivait qu'on ne puisse plus rien taper dans les champs (ex. Stock de Fil, en passant d'un onglet à l'autre) — le clavier est désormais rendu automatiquement au champ cliqué",
    "Stock de Fil : nouveau type de fil « ZX75 » (en plus de Polyneon 40 et Lurex), avec son propre stock et ses filtres",
  ]},
  { v: '0.2.38', items: [
    "Gestion Commande : correction — un utilisateur sans droit « Onglet Devis » pouvait se retrouver bloqué sur les devis au lieu des commandes (dernier onglet mémorisé par poste)",
    "Gestion Commande : le panneau de droite s'intitule désormais « Détails Commande » et affiche sous le nom de la commande « Factures : n° » ou « Non Facturé »",
    "Gestion Commande : icône € en bout de ligne pour les commandes facturées, € barré pour celles qui ne le sont pas",
    "Gestion Commande : champ « Commentaire de la commande » dans le détail, repris sur le bon de fabrication",
    "Recherche / Éditeur : clic droit sur un fichier → « Ouvrir le dossier » dans l'Explorateur",
  ]},
  { v: '0.2.37', items: [
    "Gestion Commande : possibilité de déposer des documents de fabrication et de demande de prix directement dans le détail d'une commande (glisser, choisir un fichier ou coller un e-mail) ; les documents de fabrication s'affichent en vignettes avec aperçu des images et PDF",
    "Gestion Commande / Devis : correction des devis et commandes affichés en double dans les listes",
    "Recherche / Éditeur : nouvelle case « Corbeille NAS » — les dossiers #recycle et @eaDir du NAS sont ignorés par la recherche sauf si on la coche",
    "Recherche / Éditeur : largeur des colonnes de la liste détaillée réglable à la souris (mémorisée)",
  ]},
  { v: '0.2.36', items: [
    "Stock de Fil : dans la Recherche, la photo de l'armoire s'affiche avec un cadre rouge sur l'étiquette de la bobine recherchée (gros plan + vue d'ensemble, zoom, et bouton 📍 sur chaque ligne du tableau)",
    "Stock de Fil : nouvelle page iPhone « Où est ma bobine ? » (modules/stock_fil/emplacement_mobile.html) pour retrouver l'emplacement d'une référence depuis le téléphone",
    "Gestion Commande : dans le détail d'une commande, nouvelle section « Programmes à utiliser » — un admin choisit des fichiers ou dossiers, et chaque utilisateur ouvre le dossier dans l'Explorateur ou le fichier dans son programme par défaut en cliquant dessus",
    "Pense-bête : possibilité de modifier le texte d'une note (bouton ✎)",
  ]},
  { v: '0.2.35', items: [
    "Nouveau module « Recherche / Éditeur » : explorateur des programmes de broderie (.DST, .PES, .PXF), qui remplace l'ancien onglet Visualiseur de Gestion Casaque",
    "Recherche / Éditeur : arborescence façon Explorateur Windows (Dropbox détecté automatiquement, « Ce PC » avec les vrais noms de lecteurs, « Réseau » avec détection automatique des ordinateurs + ajout manuel d'un chemin réseau mémorisé)",
    "Recherche / Éditeur : recherche par nom de fichier dans le dossier sélectionné et tous ses sous-dossiers, résultats affichés au fur et à mesure qu'ils sont trouvés",
    "Recherche / Éditeur : trois modes d'affichage (vignettes, liste détaillée avec colonnes Nom/Modifié le/Type/Taille, liste simple)",
    "Recherche / Éditeur : clic droit sur un fichier → Aperçu, Ouvrir avec l'application associée, ou Supprimer (déplacé vers la corbeille, avec confirmation)",
    "Gestion Casaque / Gestion Commande : réglages Colissimo (adresse expéditeur, code SH, Worker) et signature désormais partagés entre les deux modules au lieu d'être ressaisis séparément dans chacun",
    "Gestion Commande : référence produit affichée sur le Bon de fabrication",
    "Stock de Fil : dans le Nuancier, une couleur recherchée trouvée telle quelle affiche aussi les 2 teintes les plus proches au-dessus et en dessous",
  ]},
  { v: '0.2.34', items: [
    "Appli mobile Photos commandes : filtre « Non facturées » actif par défaut à l'ouverture",
    "Appli mobile Photos commandes : icône 👁 sur chaque commande pour voir le détail des lignes (titre, référence, quantité)",
    "Appli mobile Photos commandes : bouton pour supprimer une ligne de commande vide ou en double — si des photos y sont déjà associées, propose de les rattacher d'abord à une autre commande du même client",
    "Gestion Commande : les lignes de la commande sont affichées après les photos et les documents (fabrication / demande de prix) au lieu d'avant",
  ]},
  { v: '0.2.33', items: [
    "Appli mobile Photos commandes : nouveau bouton 📤 pour envoyer une photo déjà prise par email (pièce jointe, adresse par défaut mémorisable) ou par WhatsApp (lien, en attendant un correctif de leur bibliothèque pour l'envoi de photo directe)",
    "Appli mobile Photos commandes : commandes regroupées par client (repliées par défaut, mémorisé sur le téléphone), date de la commande affichée",
    "Nouveau petit serveur (whatsapp-server/) à lancer sur le PC de l'atelier pour ces envois — voir son README pour l'installation",
  ]},
  { v: '0.2.32', items: [
    "Gestion Commande/Casaque : le numéro de version et le bouton Réglages, avant répétés dans chaque onglet, sont regroupés dans un seul onglet « ⚙ Paramètres »",
    "Gestion Commande : vignette de l'article affichée sur chaque ligne de Devis, Commande et Bon de fabrication (récupérée depuis la vraie image du produit dans Axonaut, avec le dossier réseau partagé en repli) ; cadre avec une croix bien visible quand aucune image n'est trouvée",
    "Bon de fabrication : nom du client agrandi et mis en valeur",
    "Icône de l'application (barre latérale et écran de connexion) : nouveau symbole vêtement + bobine de fil",
    "Réglages (clé API Axonaut, Colissimo…) désormais partagés entre la version de test et la version installée — avant, chacune avait ses propres réglages sans le savoir",
  ]},
  { v: '0.2.31', items: [
    "Nouveau design de l'appli : coquille passée en barre latérale sombre (réductible), palette ivoire/terracotta et police Fraunces/Public Sans appliquées à tous les modules",
    "Tous les onglets internes (Gestion Commande, Gestion Casaque, Inventaire, Stock de Fil, Vectorisation…) ont maintenant le même style — barre en dégradé noir→terracotta, onglet actif en forme de vraie carte de classeur (coins arrondis en haut, collée au contenu)",
    "Boutons principaux harmonisés partout (dégradé noir→terracotta) au lieu d'un mélange de couleurs différentes selon le module",
    "Gestion Commande : le bouton Réglages (⚙) fonctionne maintenant depuis les 3 onglets (Devis/Commande/Facture) — avant, il ne s'ouvrait que depuis l'onglet Commande",
  ]},
  { v: '0.2.30', items: [
    "Inventaire : correction majeure de l'import du catalogue TopTex — la vraie structure (couleurs/tailles imbriquées, prix au format texte) n'était pas celle attendue, ce qui faisait perdre couleur, taille et prix sur (quasiment) toutes les lignes importées",
    "Inventaire : nouveau bouton « Créer l'article dans Axonaut » (sur une fiche article, et directement depuis une recherche TopTex) — remplit nom, catégorie, référence, description, coût de revient",
    "Axonaut n'a pas de champ image dans son API produit : l'image est à la place enregistrée automatiquement dans \\\\SB-CONFECTION\\Atelier CSB\\Images AXONAUT (clic gauche sur une vignette pour la choisir, clic droit pour zoomer)",
  ]},
  { v: '0.2.29', items: [
    "Inventaire : nouvelle méthode d'import du catalogue TopTex « via export fichier », en un seul appel au lieu de centaines de pages (à essayer en premier, plus rapide) — l'ancienne méthode page par page (avec reprise) reste disponible en repli si le format renvoyé ne convient pas",
  ]},
  { v: '0.2.28', items: [
    "Inventaire : l'import du catalogue TopTex (70 000+ références, forcément long) enregistre désormais chaque page au fur et à mesure au lieu d'attendre la toute fin — un timeout en cours de route ne fait plus tout perdre, un bouton « Reprendre l'import » permet de continuer exactement où ça s'est arrêté",
  ]},
  { v: '0.2.27', items: [
    "Inventaire : l'import du catalogue TopTex retente automatiquement en cas de timeout passager (HTTP 504/502/503) au lieu d'abandonner tout l'import, et utilise des pages plus petites pour réduire le risque",
  ]},
  { v: '0.2.26', items: [
    "Inventaire : correction de l'import du catalogue TopTex — il ne récupérait qu'un petit sous-ensemble récent (~200 lignes) au lieu du catalogue complet, d'où des références bien réelles absentes après import ; le sélecteur « Type » du Catalogue fournisseurs restait aussi vide (mauvaise extraction du champ), corrigé également",
  ]},
  { v: '0.2.25', items: [
    "Gestion Casaque : l'étiquette Colissimo s'affiche automatiquement juste après « Valider et générer » (si tout s'est bien passé), sans avoir à recliquer sur télécharger",
  ]},
  { v: '0.2.24', items: [
    "Correction (Colissimo/France Express) : la fenêtre de réglages affichait des champs vides — au lieu d'une vraie erreur — quand la connexion au serveur avait un souci passager, ce qui donnait l'impression que les réglages étaient perdus et invitait à écraser les vraies valeurs en ressaisissant. Un bandeau d'avertissement apparaît désormais dans ce cas et empêche d'enregistrer par-dessus",
  ]},
  { v: '0.2.23', items: [
    "Pense-bête : possibilité de marquer une note en priorité (⭐) — elle remonte en haut de la liste ; nécessite d'ajouter le champ « priorite » (Bool) à la collection pensebete dans PocketBase",
  ]},
  { v: '0.2.22', items: [
    "Pense-bête : bouton ↻ pour actualiser la liste des notes (utile après une note ajoutée depuis un autre appareil)",
  ]},
  { v: '0.2.21', items: [
    "Pense-bête : changer la liste d'une note ouvre maintenant un choix parmi les listes existantes (au lieu d'une saisie manuelle)",
  ]},
  { v: '0.2.20', items: [
    "Correction : en quittant l'onglet Fournisseurs (ou Axonaut) pour un autre onglet, le site affiché restait visible par-dessus le nouvel onglet au lieu de disparaître",
  ]},
  { v: '0.2.19', items: [
    "Pense-bête : possibilité de changer la liste d'une note déjà créée (tag cliquable sous chaque note)",
  ]},
  { v: '0.2.18', items: [
    "Nouvel onglet Pense-bête : les mêmes notes que sur l'appli iPhone (Pense-bête CSB), directement dans Atelier CSB",
  ]},
  { v: '0.2.17', items: [
    "Les onglets (Gestion Commande, Gestion Casaque…) peuvent maintenant être réorganisés par glisser-déposer ; l'ordre choisi est mémorisé sur ce poste",
  ]},
  { v: '0.2.16', items: [
    "Correction (la vraie cette fois) : en revenant sur l'onglet Axonaut (ou Fournisseurs) après être passé sur un autre onglet, la page restait parfois réduite à une petite bande en haut au lieu d'occuper toute la hauteur",
  ]},
  { v: '0.2.15', items: [
    "Correction : en revenant sur l'onglet Gestion Commande après être passé sur un autre onglet, la fenêtre restait parfois réduite à une petite bande en haut au lieu d'occuper toute la hauteur",
  ]},
  { v: '0.2.14', items: [
    "Gestion Commande : une commande peut désormais avoir plusieurs colis/étiquettes (bouton « Étiquette supplémentaire », chaque colis avec ses propres impression/CN23/facture/refaire/supprimer)",
  ]},
  { v: '0.2.13', items: [
    "Nouvel onglet Fournisseurs : mini-navigateur à onglets pour TopTex, Valento, Imbretex, Falk & Ross et Safety Jogger (liste modifiable avec ✎)",
    "Fournisseurs : identifiants mémorisables par site (bouton 🔑, chiffrés sur le poste), pré-remplis et validés automatiquement à l'ouverture de la page de connexion",
  ]},
  { v: '0.2.12', items: [
    "Correction : les réglages partagés (Colissimo, France Express…) ne se chargeaient pas depuis un poste à distance si la bascule automatique vers Tailscale n'avait pas eu le temps de se faire",
  ]},
  { v: '0.2.11', items: [
    "Sécurité : les données PocketBase (commandes, casaques, réglages…) exigent désormais un compte connecté, plus d'accès public",
    "Accès à distance : bascule automatique sur Tailscale si le réseau local de l'atelier n'est pas joignable",
  ]},
  { v: '0.2.10', items: [
    "Possibilité d'ouvrir 2 fenêtres de l'appli en même temps",
    "Réglages Colissimo et France Express désormais partagés entre tous les postes via PocketBase (compte Axonaut et email restent par poste)",
    "Stock de Fil : bouton pour générer un PDF de l'état du stock (numéro, couleur, quantité), trié par numéro, caisses puis étagères",
  ]},
  { v: '0.2.9', items: [
    "Gestion Commande : les réglages Colissimo/France Express/PocketBase sont maintenant migrés automatiquement vers le fichier persistant de l'appli dès l'ouverture, pour ne plus se perdre à une mise à jour",
  ]},
  { v: '0.2.8', items: [
    "Gestion Casaque : la signature de la facture douane imprimée ne disparaît plus (elle ne dépendait plus du réglage \"graphiques d'arrière-plan\" de l'imprimante)",
  ]},
  { v: '0.2.7', items: [
    "Gestion Casaque : nouvelle tentative de correction de la facture douane imprimée (mise en page sans flex ni tableau pour la ligne signature, plus fiable à l'impression)",
  ]},
  { v: '0.2.6', items: [
    "Gestion Casaque : correction de la facture douane imprimée — la signature ne saute plus sur une page à part et se trouve juste sous la dernière ligne",
  ]},
  { v: '0.2.5', items: [
    "Email : affichage des mails des 30 derniers jours en un seul chargement, bouton « Charger plus » pour remonter au-delà",
    "Email : glisser-déposer un mail vers un dossier de la colonne de gauche pour le déplacer",
    "Email : option « Conversations » pour regrouper les mails d'un même échange",
    "Stock de Fil (Trouver couleur) : outil pipette pour lire directement le code d'une couleur sur l'image",
    "Stock de Fil (Recherche) : si une référence n'est pas en stock, suggestion des couleurs les plus proches disponibles avec % d'écart",
    "Gestion Commande : suppression individuelle des photos liées à une commande, avec un droit dédié par utilisateur",
  ]},
  { v: '0.2.4', items: [
    "Correction des mises à jour automatiques sur Mac (le fichier nécessaire à l'installation automatique manquait)",
  ]},
  { v: '0.2.3', items: [
    "Onglet Commande : référence article et prix HT visibles dans le détail des lignes, réservés aux admins",
    "Nouvelle petite appli mobile pour prendre une photo depuis le téléphone et l'affecter directement à une commande",
    "Réglages Fabrication/Demande de prix : message d'erreur plus précis en cas de problème d'accès au dossier",
  ]},
  { v: '0.2.2', items: [
    "Bon de fabrication : coordonnées de l'Atelier CSB (au lieu de l'expéditeur Colissimo), logo agrandi, gestion des documents de plusieurs pages",
    "Gestion Commande : masquage complet des prix pour les comptes non-admin (liste, devis, détail des lignes)",
    "Gestion Casaque : les étiquettes/CN23/factures générées sont aussi sauvegardées sur le serveur, pas seulement sur l'appareil",
  ]},
  { v: '0.2.1', items: [
    "Droits par utilisateur pour l'onglet État du stock (Stock de Fil)",
    "Droits par utilisateur pour les boutons Exporter / Exporter les alertes / Doublons probables (Gestion Casaque)",
    "Le bouton d'étiquette (Gestion Commande) ouvre le PDF pour impression au lieu de le télécharger",
  ]},
  { v: '0.2.0', items: [
    "Les modules gardent leur état en changeant d'onglet (plus de rechargement à chaque clic)",
    "Mises à jour automatiques via GitHub Releases (plus besoin de copie manuelle sur le NAS)",
    "Module Email (IMAP) et verrou anti-double-instance",
  ]},
  { v: '0.1.0', items: [
    "Première version : Gestion Commande, Casaque, Inventaire, Stock de Fil, Prospection, Pointage, Email",
  ]},
];

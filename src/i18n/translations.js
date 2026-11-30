// Internationalization dictionary.
//
// English is the source language: the English string IS the lookup key, so the
// `en` map stays empty (t() falls back to the key when a language has no entry).
// To translate a string, add `'<exact English text>': '<translation>'` under the
// target language. Keys must match the text in the components byte-for-byte,
// including punctuation and curly apostrophes (’), or the UI falls back to English.
//
// {token} placeholders are filled in by t(key, params) at render time.

export const translations = {
  en: {},

  nl: {
    // ---- Navigation (AppLayout) ----
    Dashboard: 'Dashboard',
    'Education Tips': 'Educatieve tips',
    Invoices: 'Facturen',
    Profile: 'Profiel',
    Overview: 'Overzicht',
    Participants: 'Deelnemers',
    Documents: 'Documenten',
    'Sign out': 'Afmelden',
    'Empowering Citizens through Energy Sharing': 'Burgers versterken door energie te delen',
    'Know more': 'Meer weten',
    'Close menu': 'Menu sluiten',
    'Open menu': 'Menu openen',

    // ---- Auth pages ----
    Login: 'Inloggen',
    Email: 'E-mail',
    Password: 'Wachtwoord',
    'Show password': 'Wachtwoord tonen',
    'Hide password': 'Wachtwoord verbergen',
    'Logging in…': 'Bezig met inloggen…',
    'Forgot your password?': 'Wachtwoord vergeten?',
    'Password recovery': 'Wachtwoordherstel',
    'Sending…': 'Bezig met verzenden…',
    'Recover password': 'Wachtwoord herstellen',
    'Back to login': 'Terug naar inloggen',
    'Changing password': 'Wachtwoord wijzigen',
    'New password': 'Nieuw wachtwoord',
    'Confirm new password': 'Bevestig nieuw wachtwoord',
    'Change password': 'Wachtwoord wijzigen',
    'Back to main page': 'Terug naar hoofdpagina',

    // ---- Shared form / status ----
    'Saving…': 'Bezig met opslaan…',
    Save: 'Opslaan',
    Current: 'Huidig',
    New: 'Nieuw',
    Confirm: 'Bevestigen',
    'Password updated.': 'Wachtwoord bijgewerkt.',
    'New password and confirmation do not match.':
      'Nieuw wachtwoord en bevestiging komen niet overeen.',
    Search: 'Zoeken',
    Download: 'Downloaden',
    'Previous page': 'Vorige pagina',
    'Next page': 'Volgende pagina',
    'Page {page} of {pageCount}': 'Pagina {page} van {pageCount}',

    // ---- Configuration / Profile pages ----
    'Could not load community data: {error}': 'Kon gemeenschapsgegevens niet laden: {error}',
    'No community is linked to this session.':
      'Er is geen gemeenschap aan deze sessie gekoppeld.',
    'Community Information': 'Gemeenschapsinformatie',
    Country: 'Land',
    Name: 'Naam',
    'Start date': 'Startdatum',
    'Installed assets': 'Geïnstalleerde installaties',
    'Solar PV systems': 'Zonne-PV-systemen',
    'Battery storage systems': 'Batterijopslagsystemen',
    'EV chargers': 'EV-laders',
    'Heat pumps': 'Warmtepompen',
    'My profile': 'Mijn profiel',
    'Phone number': 'Telefoonnummer',
    Role: 'Rol',
    Community: 'Gemeenschap',
    Adress: 'Adres',

    // ---- Language switcher ----
    Language: 'Taal',
    'Choose the language for the interface': 'Kies de taal voor de interface',
    English: 'Engels',
    Dutch: 'Nederlands',
    French: 'Frans',
    Italian: 'Italiaans',
    Portuguese: 'Portugees',

    // ---- Indicators (Home / Overview) ----
    Savings: 'Besparingen',
    Sustainability: 'Duurzaamheid',
    Justice: 'Rechtvaardigheid',
    'No data yet': 'Nog geen gegevens',
    'CO₂ avoided': 'Vermeden CO₂',
    'Renewable energy used': 'Gebruikte hernieuwbare energie',
    'Jain’s Fairness Index': "Jain's Fairness Index",
    'Gini Coefficient': 'Gini-coëfficiënt',
    'Less fairness': 'Minder eerlijkheid',
    'More fairness': 'Meer eerlijkheid',
    'Low inequality': 'Lage ongelijkheid',
    'High inequality': 'Hoge ongelijkheid',
    'My installation': 'Mijn installatie',
    'Solar PV': 'Zonne-PV',
    Battery: 'Batterij',
    'EV charger': 'EV-lader',
    'Heat pump': 'Warmtepomp',
    'Since {since}': 'Sinds {since}',
    'From energy received from the community': 'Van energie ontvangen van de gemeenschap',
    'From energy shared with the community': 'Van energie gedeeld met de gemeenschap',
    'You have already avoided 3.2 kg of CO₂': 'Je hebt al 3,2 kg CO₂ vermeden',
    "You're using 65% renewable energy": 'Je gebruikt 65% hernieuwbare energie',
    "You are operating with high fairness (Jain's Fairness Index)":
      "Je werkt met hoge eerlijkheid (Jain's Fairness Index)",
    'Low inequality detected (Gini Coefficient)':
      'Lage ongelijkheid vastgesteld (Gini-coëfficiënt)',
    'Total energy exchanged within the community':
      'Totale energie uitgewisseld binnen de gemeenschap',
    'Net value generated through energy sharing in the community':
      'Nettowaarde gegenereerd door energie delen in de gemeenschap',
    'The community already avoided 160 kg of CO₂': 'De gemeenschap heeft al 160 kg CO₂ vermeden',
    'The community is using 65% renewable energy':
      'De gemeenschap gebruikt 65% hernieuwbare energie',
    "The community is operating with high fairness (Jain's Fairness Index)":
      "De gemeenschap werkt met hoge eerlijkheid (Jain's Fairness Index)",
    'Savings from community energy consumption':
      'Besparingen door energieverbruik van de gemeenschap',
    'Revenue from community energy sharing': 'Inkomsten uit energie delen in de gemeenschap',
    'The community has already avoided 250 kg of CO₂':
      'De gemeenschap heeft al 250 kg CO₂ vermeden',
    'Low inequality across the community (Gini Coefficient)':
      'Lage ongelijkheid binnen de gemeenschap (Gini-coëfficiënt)',
    'Jain’s Fairness Index (JFI) measures the equality of energy allocation among participants, ranging from 0 to 1. Values closer to 1 indicate a more equal distribution.':
      "Jain's Fairness Index (JFI) meet de gelijkheid van de energieverdeling onder deelnemers, op een schaal van 0 tot 1. Waarden dichter bij 1 duiden op een gelijkmatigere verdeling.",
    'Gini coefficient measures inequality in energy allocation, ranging from 0 to 1. A value of 0 represents perfect equality, while higher values indicate greater inequality.':
      'De Gini-coëfficiënt meet de ongelijkheid in de energieverdeling, op een schaal van 0 tot 1. Een waarde van 0 staat voor volledige gelijkheid, terwijl hogere waarden op grotere ongelijkheid duiden.',

    // ---- Energy mode switcher ----
    'Individual Energy': 'Individuele energie',
    'Community Energy': 'Gemeenschapsenergie',

    // ---- Charts ----
    'Consumption and production': 'Verbruik en productie',
    'select period': 'selecteer periode',
    'Energy kWh': 'Energie kWh',
    '← Historical': '← Historisch',
    'Forecast →': 'Prognose →',
    "This is forecasted data — the selected period hasn't happened yet.":
      'Dit zijn voorspelde gegevens — de geselecteerde periode heeft nog niet plaatsgevonden.',
    'Sample data': 'Voorbeeldgegevens',
    Sample: 'Voorbeeld',
    'Your Consumption': 'Jouw verbruik',
    'Your Production': 'Jouw productie',
    'Community Consumption': 'Verbruik gemeenschap',
    'Community Production': 'Productie gemeenschap',
    Consumption: 'Verbruik',
    Production: 'Productie',
    'Search participant': 'Zoek deelnemer',
    'Up to {max} participants · {count} selected': 'Tot {max} deelnemers · {count} geselecteerd',
    'No participants found.': 'Geen deelnemers gevonden.',
    'Select at least one participant to see their consumption and production.':
      'Selecteer ten minste één deelnemer om hun verbruik en productie te zien.',
    'No energy data available yet.': 'Er zijn nog geen energiegegevens beschikbaar.',

    // ---- Invoices page ----
    'Search invoice': 'Factuur zoeken',
    'Search by name or date': 'Zoek op naam of datum',
    'File name': 'Bestandsnaam',
    'Upload date': 'Uploaddatum',
    'No invoices found.': 'Geen facturen gevonden.',

    // ---- Participants page / table ----
    'Loading participants…': 'Deelnemers laden…',
    'Could not load participants: {error}': 'Kon deelnemers niet laden: {error}',
    'Search by name, point of delivery code or role': 'Zoek op naam, leveringspuntcode of rol',
    'Search by name, role or country': 'Zoek op naam, rol of land',
    'Point of delivery code': 'Leveringspuntcode',
    Supplier: 'Leverancier',
    'Contracted Power': 'Gecontracteerd vermogen',
    Contact: 'Contact',
    'Loading…': 'Laden…',
    'Loading data…': 'Gegevens laden…',
    Back: 'Terug',
    Consumer: 'Consument',
    Prosumer: 'Prosument',

    // ---- Documents page ----
    'Search document': 'Document zoeken',
    'Search by name, format or date': 'Zoek op naam, formaat of datum',
    Format: 'Formaat',
    'No documents to show yet.': 'Er zijn nog geen documenten om te tonen.',
    'No invoices to show yet.': 'Er zijn nog geen facturen om te tonen.',
    to: 'tot',
    'Something went wrong.': 'Er is iets misgegaan.',
    'An unexpected error occurred. Please reload the page.':
      'Er is een onverwachte fout opgetreden. Herlaad de pagina.',
    Reload: 'Herladen',
    'Your password is managed by the identity provider.':
      'Je wachtwoord wordt beheerd door de identiteitsprovider.',
    'Manage password': 'Wachtwoord beheren',
    'Password management will be available soon.': 'Wachtwoordbeheer is binnenkort beschikbaar.',
    'No documents found.': 'Geen documenten gevonden.',
    'Upload document': 'Document uploaden',
    'Supported formats: PDF, DOC, DOCX, CSV, XLSX (max. 5 MB)':
      'Ondersteunde formaten: PDF, DOC, DOCX, CSV, XLSX (max. 5 MB)',
    Upload: 'Uploaden',

    // ---- Educational tips ----
    'Understand your energy flow': 'Begrijp je energiestroom',
    'Knowing when and how your energy is produced and consumed helps you make more conscious decisions. Check your daily energy dashboard to identify when you produce more than you consume and use that insight to improve your behaviour within the community. Try shifting flexible usage like washing machines or charging devices to those peak production periods to maximise self-consumption and reduce dependency on the grid.':
      'Weten wanneer en hoe je energie wordt geproduceerd en verbruikt helpt je bewustere keuzes te maken. Bekijk je dagelijkse energiedashboard om te zien wanneer je meer produceert dan je verbruikt en gebruik dat inzicht om je gedrag binnen de gemeenschap te verbeteren. Probeer flexibel verbruik zoals wasmachines of het opladen van apparaten te verschuiven naar die piekproductieperiodes om zelfconsumptie te maximaliseren en de afhankelijkheid van het net te verminderen.',
    'Use energy when it is cleanest': 'Gebruik energie wanneer die het schoonst is',
    'Energy impact is not only about how much you use but also when you use it. Try to run high consumption activities during periods when renewable energy is more available in the community. This helps reduce CO₂ emissions and increases the overall efficiency of the system.':
      'De impact van energie gaat niet alleen over hoeveel je gebruikt, maar ook over wanneer je het gebruikt. Probeer energie-intensieve activiteiten uit te voeren tijdens periodes waarin er meer hernieuwbare energie beschikbaar is in de gemeenschap. Dit helpt de CO₂-uitstoot te verminderen en verhoogt de algehele efficiëntie van het systeem.',
    'Increase your self consumption': 'Verhoog je zelfconsumptie',
    'The more energy you use directly from your own production, the more efficient your participation becomes. Monitor your production versus consumption and try to align your usage with your own energy generation instead of exporting too much to the grid.':
      'Hoe meer energie je rechtstreeks uit je eigen productie gebruikt, hoe efficiënter je deelname wordt. Houd je productie versus verbruik in de gaten en probeer je verbruik af te stemmen op je eigen energieopwekking in plaats van te veel aan het net te leveren.',
    'Shift heavy appliances to off-peak hours': 'Verplaats zware apparaten naar daluren',
    'Run washing machines, dishwashers and dryers outside peak demand hours to reduce strain on the grid and lower your costs.':
      'Gebruik wasmachines, vaatwassers en drogers buiten de piekuren om het net te ontlasten en je kosten te verlagen.',
    'Unplug devices on standby': 'Trek apparaten in stand-by uit het stopcontact',
    'Chargers, TVs and game consoles draw power even when off. Unplugging them or using a power strip can cut phantom load.':
      'Opladers, tv’s en spelconsoles verbruiken stroom, zelfs wanneer ze uit staan. Ze uit het stopcontact halen of een stekkerdoos gebruiken kan het sluipverbruik verminderen.',
    'Switch to LED lighting': 'Stap over op ledverlichting',
    'LED bulbs use up to 80% less energy than incandescent bulbs and last much longer, reducing both consumption and waste.':
      'Ledlampen gebruiken tot 80% minder energie dan gloeilampen en gaan veel langer mee, waardoor zowel verbruik als afval afneemt.',
    'Set your thermostat a few degrees lower in winter':
      'Zet je thermostaat in de winter een paar graden lager',
    'Lowering your heating by just 1-2°C can noticeably cut energy use without a meaningful loss of comfort.':
      'Je verwarming slechts 1-2°C lager zetten kan het energieverbruik merkbaar verlagen zonder noemenswaardig comfortverlies.',
    'Seal draughts around doors and windows': 'Dicht tocht rond deuren en ramen af',
    'Draught-proofing keeps warm air in during winter and cool air in during summer, reducing heating and cooling demand.':
      'Tochtwering houdt warme lucht binnen in de winter en koele lucht binnen in de zomer, waardoor de vraag naar verwarming en koeling daalt.',
    'Monitor your usage patterns': 'Houd je verbruikspatronen in de gaten',
    'Reviewing your consumption regularly helps you spot unusual spikes and understand which habits make the biggest difference.':
      'Je verbruik regelmatig bekijken helpt je ongewone pieken op te sporen en te begrijpen welke gewoonten het grootste verschil maken.',
    'Share community resources when available': 'Deel gemeenschapsmiddelen wanneer beschikbaar',
    'If you’re part of a community energy scheme, coordinating usage with neighbours can improve overall efficiency and savings.':
      'Als je deel uitmaakt van een gemeenschapsenergieproject, kan het afstemmen van verbruik met buren de algehele efficiëntie en besparingen verbeteren.',
  },

  fr: {
    // ---- Navigation (AppLayout) ----
    Dashboard: 'Tableau de bord',
    'Education Tips': 'Conseils éducatifs',
    Invoices: 'Factures',
    Profile: 'Profil',
    Overview: 'Vue d’ensemble',
    Participants: 'Participants',
    Documents: 'Documents',
    'Sign out': 'Se déconnecter',
    'Empowering Citizens through Energy Sharing':
      'Donner aux citoyens les moyens d’agir par le partage d’énergie',
    'Know more': 'En savoir plus',
    'Close menu': 'Fermer le menu',
    'Open menu': 'Ouvrir le menu',

    // ---- Auth pages ----
    Login: 'Connexion',
    Email: 'E-mail',
    Password: 'Mot de passe',
    'Show password': 'Afficher le mot de passe',
    'Hide password': 'Masquer le mot de passe',
    'Logging in…': 'Connexion…',
    'Forgot your password?': 'Mot de passe oublié ?',
    'Password recovery': 'Récupération du mot de passe',
    'Sending…': 'Envoi…',
    'Recover password': 'Récupérer le mot de passe',
    'Back to login': 'Retour à la connexion',
    'Changing password': 'Modification du mot de passe',
    'New password': 'Nouveau mot de passe',
    'Confirm new password': 'Confirmer le nouveau mot de passe',
    'Change password': 'Modifier le mot de passe',
    'Back to main page': 'Retour à la page principale',

    // ---- Shared form / status ----
    'Saving…': 'Enregistrement…',
    Save: 'Enregistrer',
    Current: 'Actuel',
    New: 'Nouveau',
    Confirm: 'Confirmer',
    'Password updated.': 'Mot de passe mis à jour.',
    'New password and confirmation do not match.':
      'Le nouveau mot de passe et la confirmation ne correspondent pas.',
    Search: 'Rechercher',
    Download: 'Télécharger',
    'Previous page': 'Page précédente',
    'Next page': 'Page suivante',
    'Page {page} of {pageCount}': 'Page {page} sur {pageCount}',

    // ---- Configuration / Profile pages ----
    'Could not load community data: {error}':
      'Impossible de charger les données de la communauté : {error}',
    'No community is linked to this session.':
      'Aucune communauté n’est associée à cette session.',
    'Community Information': 'Informations sur la communauté',
    Country: 'Pays',
    Name: 'Nom',
    'Start date': 'Date de début',
    'Installed assets': 'Équipements installés',
    'Solar PV systems': 'Systèmes photovoltaïques',
    'Battery storage systems': 'Systèmes de stockage par batterie',
    'EV chargers': 'Bornes de recharge',
    'Heat pumps': 'Pompes à chaleur',
    'My profile': 'Mon profil',
    'Phone number': 'Numéro de téléphone',
    Role: 'Rôle',
    Community: 'Communauté',
    Adress: 'Adresse',

    // ---- Language switcher ----
    Language: 'Langue',
    'Choose the language for the interface': 'Choisissez la langue de l’interface',
    English: 'Anglais',
    Dutch: 'Néerlandais',
    French: 'Français',
    Italian: 'Italien',
    Portuguese: 'Portugais',

    // ---- Indicators (Home / Overview) ----
    Savings: 'Économies',
    Sustainability: 'Durabilité',
    Justice: 'Justice',
    'No data yet': 'Pas encore de données',
    'CO₂ avoided': 'CO₂ évité',
    'Renewable energy used': 'Énergie renouvelable utilisée',
    'Jain’s Fairness Index': 'Indice d’équité de Jain',
    'Gini Coefficient': 'Coefficient de Gini',
    'Less fairness': 'Moins d’équité',
    'More fairness': 'Plus d’équité',
    'Low inequality': 'Faible inégalité',
    'High inequality': 'Forte inégalité',
    'My installation': 'Mon installation',
    'Solar PV': 'Photovoltaïque',
    Battery: 'Batterie',
    'EV charger': 'Borne de recharge',
    'Heat pump': 'Pompe à chaleur',
    'Since {since}': 'Depuis {since}',
    'From energy received from the community': 'À partir de l’énergie reçue de la communauté',
    'From energy shared with the community': 'À partir de l’énergie partagée avec la communauté',
    'You have already avoided 3.2 kg of CO₂': 'Vous avez déjà évité 3,2 kg de CO₂',
    "You're using 65% renewable energy": 'Vous utilisez 65 % d’énergie renouvelable',
    "You are operating with high fairness (Jain's Fairness Index)":
      'Vous fonctionnez avec une grande équité (indice d’équité de Jain)',
    'Low inequality detected (Gini Coefficient)':
      'Faible inégalité détectée (coefficient de Gini)',
    'Total energy exchanged within the community':
      'Énergie totale échangée au sein de la communauté',
    'Net value generated through energy sharing in the community':
      'Valeur nette générée par le partage d’énergie dans la communauté',
    'The community already avoided 160 kg of CO₂': 'La communauté a déjà évité 160 kg de CO₂',
    'The community is using 65% renewable energy':
      'La communauté utilise 65 % d’énergie renouvelable',
    "The community is operating with high fairness (Jain's Fairness Index)":
      'La communauté fonctionne avec une grande équité (indice d’équité de Jain)',
    'Savings from community energy consumption':
      'Économies liées à la consommation d’énergie de la communauté',
    'Revenue from community energy sharing': 'Revenus du partage d’énergie de la communauté',
    'The community has already avoided 250 kg of CO₂':
      'La communauté a déjà évité 250 kg de CO₂',
    'Low inequality across the community (Gini Coefficient)':
      'Faible inégalité au sein de la communauté (coefficient de Gini)',
    'Jain’s Fairness Index (JFI) measures the equality of energy allocation among participants, ranging from 0 to 1. Values closer to 1 indicate a more equal distribution.':
      'L’indice d’équité de Jain (JFI) mesure l’égalité de la répartition de l’énergie entre les participants, sur une échelle de 0 à 1. Les valeurs proches de 1 indiquent une répartition plus équitable.',
    'Gini coefficient measures inequality in energy allocation, ranging from 0 to 1. A value of 0 represents perfect equality, while higher values indicate greater inequality.':
      'Le coefficient de Gini mesure l’inégalité dans la répartition de l’énergie, sur une échelle de 0 à 1. Une valeur de 0 représente une égalité parfaite, tandis que des valeurs plus élevées indiquent une plus grande inégalité.',

    // ---- Energy mode switcher ----
    'Individual Energy': 'Énergie individuelle',
    'Community Energy': 'Énergie de la communauté',

    // ---- Charts ----
    'Consumption and production': 'Consommation et production',
    'select period': 'sélectionner la période',
    'Energy kWh': 'Énergie kWh',
    '← Historical': '← Historique',
    'Forecast →': 'Prévision →',
    "This is forecasted data — the selected period hasn't happened yet.":
      'Ce sont des données prévisionnelles — la période sélectionnée n’a pas encore eu lieu.',
    'Sample data': 'Données d’exemple',
    Sample: 'Exemple',
    'Your Consumption': 'Votre consommation',
    'Your Production': 'Votre production',
    'Community Consumption': 'Consommation de la communauté',
    'Community Production': 'Production de la communauté',
    Consumption: 'Consommation',
    Production: 'Production',
    'Search participant': 'Rechercher un participant',
    'Up to {max} participants · {count} selected':
      'Jusqu’à {max} participants · {count} sélectionné(s)',
    'No participants found.': 'Aucun participant trouvé.',
    'Select at least one participant to see their consumption and production.':
      'Sélectionnez au moins un participant pour voir sa consommation et sa production.',
    'No energy data available yet.': 'Aucune donnée énergétique disponible pour le moment.',

    // ---- Invoices page ----
    'Search invoice': 'Rechercher une facture',
    'Search by name or date': 'Rechercher par nom ou date',
    'File name': 'Nom du fichier',
    'Upload date': 'Date d’ajout',
    'No invoices found.': 'Aucune facture trouvée.',

    // ---- Participants page / table ----
    'Loading participants…': 'Chargement des participants…',
    'Could not load participants: {error}': 'Impossible de charger les participants : {error}',
    'Search by name, point of delivery code or role':
      'Rechercher par nom, code de point de livraison ou rôle',
    'Search by name, role or country': 'Rechercher par nom, rôle ou pays',
    'Point of delivery code': 'Code de point de livraison',
    Supplier: 'Fournisseur',
    'Contracted Power': 'Puissance souscrite',
    Contact: 'Contact',
    'Loading…': 'Chargement…',
    'Loading data…': 'Chargement des données…',
    Back: 'Retour',
    Consumer: 'Consommateur',
    Prosumer: 'Prosommateur',

    // ---- Documents page ----
    'Search document': 'Rechercher un document',
    'Search by name, format or date': 'Rechercher par nom, format ou date',
    Format: 'Format',
    'No documents to show yet.': 'Aucun document à afficher pour le moment.',
    'No invoices to show yet.': 'Aucune facture à afficher pour le moment.',
    to: 'au',
    'Something went wrong.': 'Une erreur est survenue.',
    'An unexpected error occurred. Please reload the page.':
      'Une erreur inattendue s’est produite. Veuillez recharger la page.',
    Reload: 'Recharger',
    'Your password is managed by the identity provider.':
      'Votre mot de passe est géré par le fournisseur d’identité.',
    'Manage password': 'Gérer le mot de passe',
    'Password management will be available soon.':
      'La gestion du mot de passe sera bientôt disponible.',
    'No documents found.': 'Aucun document trouvé.',
    'Upload document': 'Importer un document',
    'Supported formats: PDF, DOC, DOCX, CSV, XLSX (max. 5 MB)':
      'Formats pris en charge : PDF, DOC, DOCX, CSV, XLSX (max. 5 Mo)',
    Upload: 'Importer',

    // ---- Educational tips ----
    'Understand your energy flow': 'Comprenez votre flux d’énergie',
    'Knowing when and how your energy is produced and consumed helps you make more conscious decisions. Check your daily energy dashboard to identify when you produce more than you consume and use that insight to improve your behaviour within the community. Try shifting flexible usage like washing machines or charging devices to those peak production periods to maximise self-consumption and reduce dependency on the grid.':
      'Savoir quand et comment votre énergie est produite et consommée vous aide à prendre des décisions plus conscientes. Consultez votre tableau de bord énergétique quotidien pour repérer les moments où vous produisez plus que vous ne consommez et utilisez cette information pour améliorer votre comportement au sein de la communauté. Essayez de déplacer les usages flexibles comme les machines à laver ou la recharge des appareils vers ces périodes de production maximale afin de maximiser l’autoconsommation et de réduire la dépendance au réseau.',
    'Use energy when it is cleanest': 'Utilisez l’énergie quand elle est la plus propre',
    'Energy impact is not only about how much you use but also when you use it. Try to run high consumption activities during periods when renewable energy is more available in the community. This helps reduce CO₂ emissions and increases the overall efficiency of the system.':
      'L’impact de l’énergie ne dépend pas seulement de la quantité que vous utilisez, mais aussi du moment où vous l’utilisez. Essayez d’effectuer les activités à forte consommation pendant les périodes où l’énergie renouvelable est plus disponible dans la communauté. Cela contribue à réduire les émissions de CO₂ et augmente l’efficacité globale du système.',
    'Increase your self consumption': 'Augmentez votre autoconsommation',
    'The more energy you use directly from your own production, the more efficient your participation becomes. Monitor your production versus consumption and try to align your usage with your own energy generation instead of exporting too much to the grid.':
      'Plus vous utilisez directement l’énergie issue de votre propre production, plus votre participation devient efficace. Surveillez votre production par rapport à votre consommation et essayez d’aligner votre utilisation sur votre propre production d’énergie plutôt que d’exporter trop vers le réseau.',
    'Shift heavy appliances to off-peak hours':
      'Décalez les gros appareils vers les heures creuses',
    'Run washing machines, dishwashers and dryers outside peak demand hours to reduce strain on the grid and lower your costs.':
      'Faites fonctionner les machines à laver, lave-vaisselle et sèche-linge en dehors des heures de pointe pour réduire la pression sur le réseau et diminuer vos coûts.',
    'Unplug devices on standby': 'Débranchez les appareils en veille',
    'Chargers, TVs and game consoles draw power even when off. Unplugging them or using a power strip can cut phantom load.':
      'Les chargeurs, téléviseurs et consoles de jeux consomment de l’électricité même éteints. Les débrancher ou utiliser une multiprise permet de réduire la consommation fantôme.',
    'Switch to LED lighting': 'Passez à l’éclairage LED',
    'LED bulbs use up to 80% less energy than incandescent bulbs and last much longer, reducing both consumption and waste.':
      'Les ampoules LED consomment jusqu’à 80 % d’énergie en moins que les ampoules à incandescence et durent bien plus longtemps, réduisant à la fois la consommation et les déchets.',
    'Set your thermostat a few degrees lower in winter':
      'Réglez votre thermostat quelques degrés plus bas en hiver',
    'Lowering your heating by just 1-2°C can noticeably cut energy use without a meaningful loss of comfort.':
      'Baisser votre chauffage de seulement 1 à 2 °C peut réduire sensiblement la consommation d’énergie sans perte de confort notable.',
    'Seal draughts around doors and windows':
      'Calfeutrez les courants d’air autour des portes et des fenêtres',
    'Draught-proofing keeps warm air in during winter and cool air in during summer, reducing heating and cooling demand.':
      'Le calfeutrage conserve l’air chaud à l’intérieur en hiver et l’air frais en été, réduisant les besoins de chauffage et de climatisation.',
    'Monitor your usage patterns': 'Surveillez vos habitudes de consommation',
    'Reviewing your consumption regularly helps you spot unusual spikes and understand which habits make the biggest difference.':
      'Examiner régulièrement votre consommation vous aide à repérer les pics inhabituels et à comprendre quelles habitudes font le plus de différence.',
    'Share community resources when available':
      'Partagez les ressources de la communauté lorsqu’elles sont disponibles',
    'If you’re part of a community energy scheme, coordinating usage with neighbours can improve overall efficiency and savings.':
      'Si vous faites partie d’un projet d’énergie communautaire, coordonner votre consommation avec vos voisins peut améliorer l’efficacité globale et les économies.',
  },

  it: {
    // ---- Navigation (AppLayout) ----
    Dashboard: 'Dashboard',
    'Education Tips': 'Consigli educativi',
    Invoices: 'Fatture',
    Profile: 'Profilo',
    Overview: 'Panoramica',
    Participants: 'Partecipanti',
    Documents: 'Documenti',
    'Sign out': 'Esci',
    'Empowering Citizens through Energy Sharing':
      'Dare potere ai cittadini attraverso la condivisione dell’energia',
    'Know more': 'Scopri di più',
    'Close menu': 'Chiudi il menu',
    'Open menu': 'Apri il menu',

    // ---- Auth pages ----
    Login: 'Accedi',
    Email: 'E-mail',
    Password: 'Password',
    'Show password': 'Mostra password',
    'Hide password': 'Nascondi password',
    'Logging in…': 'Accesso in corso…',
    'Forgot your password?': 'Password dimenticata?',
    'Password recovery': 'Recupero password',
    'Sending…': 'Invio in corso…',
    'Recover password': 'Recupera password',
    'Back to login': 'Torna all’accesso',
    'Changing password': 'Modifica della password',
    'New password': 'Nuova password',
    'Confirm new password': 'Conferma la nuova password',
    'Change password': 'Modifica password',
    'Back to main page': 'Torna alla pagina principale',

    // ---- Shared form / status ----
    'Saving…': 'Salvataggio…',
    Save: 'Salva',
    Current: 'Attuale',
    New: 'Nuova',
    Confirm: 'Conferma',
    'Password updated.': 'Password aggiornata.',
    'New password and confirmation do not match.':
      'La nuova password e la conferma non corrispondono.',
    Search: 'Cerca',
    Download: 'Scarica',
    'Previous page': 'Pagina precedente',
    'Next page': 'Pagina successiva',
    'Page {page} of {pageCount}': 'Pagina {page} di {pageCount}',

    // ---- Configuration / Profile pages ----
    'Could not load community data: {error}':
      'Impossibile caricare i dati della comunità: {error}',
    'No community is linked to this session.':
      'Nessuna comunità è collegata a questa sessione.',
    'Community Information': 'Informazioni sulla comunità',
    Country: 'Paese',
    Name: 'Nome',
    'Start date': 'Data di inizio',
    'Installed assets': 'Impianti installati',
    'Solar PV systems': 'Impianti fotovoltaici',
    'Battery storage systems': 'Sistemi di accumulo a batteria',
    'EV chargers': 'Colonnine di ricarica',
    'Heat pumps': 'Pompe di calore',
    'My profile': 'Il mio profilo',
    'Phone number': 'Numero di telefono',
    Role: 'Ruolo',
    Community: 'Comunità',
    Adress: 'Indirizzo',

    // ---- Language switcher ----
    Language: 'Lingua',
    'Choose the language for the interface': 'Scegli la lingua dell’interfaccia',
    English: 'Inglese',
    Dutch: 'Olandese',
    French: 'Francese',
    Italian: 'Italiano',
    Portuguese: 'Portoghese',

    // ---- Indicators (Home / Overview) ----
    Savings: 'Risparmi',
    Sustainability: 'Sostenibilità',
    Justice: 'Giustizia',
    'No data yet': 'Ancora nessun dato',
    'CO₂ avoided': 'CO₂ evitata',
    'Renewable energy used': 'Energia rinnovabile utilizzata',
    'Jain’s Fairness Index': 'Indice di equità di Jain',
    'Gini Coefficient': 'Coefficiente di Gini',
    'Less fairness': 'Minore equità',
    'More fairness': 'Maggiore equità',
    'Low inequality': 'Bassa disuguaglianza',
    'High inequality': 'Alta disuguaglianza',
    'My installation': 'Il mio impianto',
    'Solar PV': 'Fotovoltaico',
    Battery: 'Batteria',
    'EV charger': 'Colonnina di ricarica',
    'Heat pump': 'Pompa di calore',
    'Since {since}': 'Dal {since}',
    'From energy received from the community': 'Dall’energia ricevuta dalla comunità',
    'From energy shared with the community': 'Dall’energia condivisa con la comunità',
    'You have already avoided 3.2 kg of CO₂': 'Hai già evitato 3,2 kg di CO₂',
    "You're using 65% renewable energy": 'Stai usando il 65% di energia rinnovabile',
    "You are operating with high fairness (Jain's Fairness Index)":
      'Operi con elevata equità (indice di equità di Jain)',
    'Low inequality detected (Gini Coefficient)':
      'Rilevata bassa disuguaglianza (coefficiente di Gini)',
    'Total energy exchanged within the community':
      'Energia totale scambiata all’interno della comunità',
    'Net value generated through energy sharing in the community':
      'Valore netto generato dalla condivisione dell’energia nella comunità',
    'The community already avoided 160 kg of CO₂': 'La comunità ha già evitato 160 kg di CO₂',
    'The community is using 65% renewable energy':
      'La comunità sta usando il 65% di energia rinnovabile',
    "The community is operating with high fairness (Jain's Fairness Index)":
      'La comunità opera con elevata equità (indice di equità di Jain)',
    'Savings from community energy consumption':
      'Risparmi dal consumo di energia della comunità',
    'Revenue from community energy sharing':
      'Ricavi dalla condivisione dell’energia della comunità',
    'The community has already avoided 250 kg of CO₂':
      'La comunità ha già evitato 250 kg di CO₂',
    'Low inequality across the community (Gini Coefficient)':
      'Bassa disuguaglianza nella comunità (coefficiente di Gini)',
    'Jain’s Fairness Index (JFI) measures the equality of energy allocation among participants, ranging from 0 to 1. Values closer to 1 indicate a more equal distribution.':
      'L’indice di equità di Jain (JFI) misura l’uguaglianza della distribuzione dell’energia tra i partecipanti, su una scala da 0 a 1. Valori più vicini a 1 indicano una distribuzione più equa.',
    'Gini coefficient measures inequality in energy allocation, ranging from 0 to 1. A value of 0 represents perfect equality, while higher values indicate greater inequality.':
      'Il coefficiente di Gini misura la disuguaglianza nella distribuzione dell’energia, su una scala da 0 a 1. Un valore di 0 rappresenta la perfetta uguaglianza, mentre valori più alti indicano una maggiore disuguaglianza.',

    // ---- Energy mode switcher ----
    'Individual Energy': 'Energia individuale',
    'Community Energy': 'Energia della comunità',

    // ---- Charts ----
    'Consumption and production': 'Consumo e produzione',
    'select period': 'seleziona periodo',
    'Energy kWh': 'Energia kWh',
    '← Historical': '← Storico',
    'Forecast →': 'Previsione →',
    "This is forecasted data — the selected period hasn't happened yet.":
      'Questi sono dati previsti — il periodo selezionato non è ancora avvenuto.',
    'Sample data': 'Dati di esempio',
    Sample: 'Esempio',
    'Your Consumption': 'Il tuo consumo',
    'Your Production': 'La tua produzione',
    'Community Consumption': 'Consumo della comunità',
    'Community Production': 'Produzione della comunità',
    Consumption: 'Consumo',
    Production: 'Produzione',
    'Search participant': 'Cerca partecipante',
    'Up to {max} participants · {count} selected':
      'Fino a {max} partecipanti · {count} selezionati',
    'No participants found.': 'Nessun partecipante trovato.',
    'Select at least one participant to see their consumption and production.':
      'Seleziona almeno un partecipante per vederne consumo e produzione.',
    'No energy data available yet.': 'Nessun dato energetico ancora disponibile.',

    // ---- Invoices page ----
    'Search invoice': 'Cerca fattura',
    'Search by name or date': 'Cerca per nome o data',
    'File name': 'Nome del file',
    'Upload date': 'Data di caricamento',
    'No invoices found.': 'Nessuna fattura trovata.',

    // ---- Participants page / table ----
    'Loading participants…': 'Caricamento partecipanti…',
    'Could not load participants: {error}': 'Impossibile caricare i partecipanti: {error}',
    'Search by name, point of delivery code or role':
      'Cerca per nome, codice punto di consegna o ruolo',
    'Search by name, role or country': 'Cerca per nome, ruolo o paese',
    'Point of delivery code': 'Codice punto di consegna',
    Supplier: 'Fornitore',
    'Contracted Power': 'Potenza contrattuale',
    Contact: 'Contatto',
    'Loading…': 'Caricamento…',
    'Loading data…': 'Caricamento dati…',
    Back: 'Indietro',
    Consumer: 'Consumatore',
    Prosumer: 'Prosumer',

    // ---- Documents page ----
    'Search document': 'Cerca documento',
    'Search by name, format or date': 'Cerca per nome, formato o data',
    Format: 'Formato',
    'No documents to show yet.': 'Nessun documento da mostrare per ora.',
    'No invoices to show yet.': 'Nessuna fattura da mostrare per ora.',
    to: 'al',
    'Something went wrong.': 'Qualcosa è andato storto.',
    'An unexpected error occurred. Please reload the page.':
      'Si è verificato un errore imprevisto. Ricarica la pagina.',
    Reload: 'Ricarica',
    'Your password is managed by the identity provider.':
      'La tua password è gestita dal provider di identità.',
    'Manage password': 'Gestisci password',
    'Password management will be available soon.':
      'La gestione della password sarà presto disponibile.',
    'No documents found.': 'Nessun documento trovato.',
    'Upload document': 'Carica documento',
    'Supported formats: PDF, DOC, DOCX, CSV, XLSX (max. 5 MB)':
      'Formati supportati: PDF, DOC, DOCX, CSV, XLSX (max. 5 MB)',
    Upload: 'Carica',

    // ---- Educational tips ----
    'Understand your energy flow': 'Comprendi il tuo flusso di energia',
    'Knowing when and how your energy is produced and consumed helps you make more conscious decisions. Check your daily energy dashboard to identify when you produce more than you consume and use that insight to improve your behaviour within the community. Try shifting flexible usage like washing machines or charging devices to those peak production periods to maximise self-consumption and reduce dependency on the grid.':
      'Sapere quando e come viene prodotta e consumata la tua energia ti aiuta a prendere decisioni più consapevoli. Controlla la tua dashboard energetica giornaliera per individuare i momenti in cui produci più di quanto consumi e usa questa informazione per migliorare il tuo comportamento all’interno della comunità. Prova a spostare i consumi flessibili come lavatrici o la ricarica dei dispositivi verso quei periodi di produzione di picco per massimizzare l’autoconsumo e ridurre la dipendenza dalla rete.',
    'Use energy when it is cleanest': 'Usa l’energia quando è più pulita',
    'Energy impact is not only about how much you use but also when you use it. Try to run high consumption activities during periods when renewable energy is more available in the community. This helps reduce CO₂ emissions and increases the overall efficiency of the system.':
      'L’impatto dell’energia non riguarda solo quanta ne usi, ma anche quando la usi. Cerca di svolgere le attività ad alto consumo nei periodi in cui l’energia rinnovabile è più disponibile nella comunità. Questo aiuta a ridurre le emissioni di CO₂ e aumenta l’efficienza complessiva del sistema.',
    'Increase your self consumption': 'Aumenta il tuo autoconsumo',
    'The more energy you use directly from your own production, the more efficient your participation becomes. Monitor your production versus consumption and try to align your usage with your own energy generation instead of exporting too much to the grid.':
      'Più energia usi direttamente dalla tua produzione, più efficiente diventa la tua partecipazione. Monitora la tua produzione rispetto al consumo e cerca di allineare il tuo utilizzo alla tua generazione di energia invece di esportare troppo verso la rete.',
    'Shift heavy appliances to off-peak hours':
      'Sposta gli elettrodomestici energivori nelle ore non di punta',
    'Run washing machines, dishwashers and dryers outside peak demand hours to reduce strain on the grid and lower your costs.':
      'Usa lavatrici, lavastoviglie e asciugatrici al di fuori delle ore di punta per ridurre il carico sulla rete e abbassare i costi.',
    'Unplug devices on standby': 'Scollega i dispositivi in standby',
    'Chargers, TVs and game consoles draw power even when off. Unplugging them or using a power strip can cut phantom load.':
      'Caricabatterie, TV e console da gioco consumano energia anche da spenti. Scollegarli o usare una ciabatta multipresa può ridurre il consumo fantasma.',
    'Switch to LED lighting': 'Passa all’illuminazione a LED',
    'LED bulbs use up to 80% less energy than incandescent bulbs and last much longer, reducing both consumption and waste.':
      'Le lampadine a LED consumano fino all’80% di energia in meno rispetto a quelle a incandescenza e durano molto più a lungo, riducendo sia il consumo sia i rifiuti.',
    'Set your thermostat a few degrees lower in winter':
      'Imposta il termostato di qualche grado più basso in inverno',
    'Lowering your heating by just 1-2°C can noticeably cut energy use without a meaningful loss of comfort.':
      'Abbassare il riscaldamento di appena 1-2 °C può ridurre sensibilmente il consumo di energia senza una perdita di comfort significativa.',
    'Seal draughts around doors and windows': 'Sigilla gli spifferi attorno a porte e finestre',
    'Draught-proofing keeps warm air in during winter and cool air in during summer, reducing heating and cooling demand.':
      'La sigillatura trattiene l’aria calda in inverno e l’aria fresca in estate, riducendo il fabbisogno di riscaldamento e raffrescamento.',
    'Monitor your usage patterns': 'Monitora le tue abitudini di consumo',
    'Reviewing your consumption regularly helps you spot unusual spikes and understand which habits make the biggest difference.':
      'Rivedere regolarmente il consumo ti aiuta a individuare picchi insoliti e a capire quali abitudini fanno la differenza maggiore.',
    'Share community resources when available':
      'Condividi le risorse della comunità quando disponibili',
    'If you’re part of a community energy scheme, coordinating usage with neighbours can improve overall efficiency and savings.':
      'Se fai parte di un progetto di energia comunitaria, coordinare i consumi con i vicini può migliorare l’efficienza complessiva e i risparmi.',
  },

  pt: {
    // ---- Navigation (AppLayout) ----
    Dashboard: 'Painel',
    'Education Tips': 'Dicas educativas',
    Invoices: 'Faturas',
    Profile: 'Perfil',
    Overview: 'Visão geral',
    Participants: 'Participantes',
    Documents: 'Documentos',
    'Sign out': 'Terminar sessão',
    'Empowering Citizens through Energy Sharing':
      'Capacitar os cidadãos através da partilha de energia',
    'Know more': 'Saber mais',
    'Close menu': 'Fechar menu',
    'Open menu': 'Abrir menu',

    // ---- Auth pages ----
    Login: 'Entrar',
    Email: 'E-mail',
    Password: 'Palavra-passe',
    'Show password': 'Mostrar palavra-passe',
    'Hide password': 'Ocultar palavra-passe',
    'Logging in…': 'A entrar…',
    'Forgot your password?': 'Esqueceu-se da palavra-passe?',
    'Password recovery': 'Recuperação de palavra-passe',
    'Sending…': 'A enviar…',
    'Recover password': 'Recuperar palavra-passe',
    'Back to login': 'Voltar ao início de sessão',
    'Changing password': 'A alterar a palavra-passe',
    'New password': 'Nova palavra-passe',
    'Confirm new password': 'Confirmar nova palavra-passe',
    'Change password': 'Alterar palavra-passe',
    'Back to main page': 'Voltar à página principal',

    // ---- Shared form / status ----
    'Saving…': 'A guardar…',
    Save: 'Guardar',
    Current: 'Atual',
    New: 'Nova',
    Confirm: 'Confirmar',
    'Password updated.': 'Palavra-passe atualizada.',
    'New password and confirmation do not match.':
      'A nova palavra-passe e a confirmação não coincidem.',
    Search: 'Pesquisar',
    Download: 'Transferir',
    'Previous page': 'Página anterior',
    'Next page': 'Página seguinte',
    'Page {page} of {pageCount}': 'Página {page} de {pageCount}',

    // ---- Configuration / Profile pages ----
    'Could not load community data: {error}':
      'Não foi possível carregar os dados da comunidade: {error}',
    'No community is linked to this session.':
      'Não há nenhuma comunidade associada a esta sessão.',
    'Community Information': 'Informação da comunidade',
    Country: 'País',
    Name: 'Nome',
    'Start date': 'Data de início',
    'Installed assets': 'Ativos instalados',
    'Solar PV systems': 'Sistemas fotovoltaicos',
    'Battery storage systems': 'Sistemas de armazenamento em bateria',
    'EV chargers': 'Carregadores de VE',
    'Heat pumps': 'Bombas de calor',
    'My profile': 'O meu perfil',
    'Phone number': 'Número de telefone',
    Role: 'Função',
    Community: 'Comunidade',
    Adress: 'Morada',

    // ---- Language switcher ----
    Language: 'Idioma',
    'Choose the language for the interface': 'Escolha o idioma da interface',
    English: 'Inglês',
    Dutch: 'Neerlandês',
    French: 'Francês',
    Italian: 'Italiano',
    Portuguese: 'Português',

    // ---- Indicators (Home / Overview) ----
    Savings: 'Poupanças',
    Sustainability: 'Sustentabilidade',
    Justice: 'Justiça',
    'No data yet': 'Ainda sem dados',
    'CO₂ avoided': 'CO₂ evitado',
    'Renewable energy used': 'Energia renovável utilizada',
    'Jain’s Fairness Index': 'Índice de Equidade de Jain',
    'Gini Coefficient': 'Coeficiente de Gini',
    'Less fairness': 'Menos equidade',
    'More fairness': 'Mais equidade',
    'Low inequality': 'Baixa desigualdade',
    'High inequality': 'Alta desigualdade',
    'My installation': 'A minha instalação',
    'Solar PV': 'Fotovoltaico',
    Battery: 'Bateria',
    'EV charger': 'Carregador de VE',
    'Heat pump': 'Bomba de calor',
    'Since {since}': 'Desde {since}',
    'From energy received from the community': 'Da energia recebida da comunidade',
    'From energy shared with the community': 'Da energia partilhada com a comunidade',
    'You have already avoided 3.2 kg of CO₂': 'Já evitou 3,2 kg de CO₂',
    "You're using 65% renewable energy": 'Está a usar 65% de energia renovável',
    "You are operating with high fairness (Jain's Fairness Index)":
      'Está a operar com elevada equidade (Índice de Equidade de Jain)',
    'Low inequality detected (Gini Coefficient)':
      'Baixa desigualdade detetada (Coeficiente de Gini)',
    'Total energy exchanged within the community':
      'Energia total trocada dentro da comunidade',
    'Net value generated through energy sharing in the community':
      'Valor líquido gerado pela partilha de energia na comunidade',
    'The community already avoided 160 kg of CO₂': 'A comunidade já evitou 160 kg de CO₂',
    'The community is using 65% renewable energy':
      'A comunidade está a usar 65% de energia renovável',
    "The community is operating with high fairness (Jain's Fairness Index)":
      'A comunidade está a operar com elevada equidade (Índice de Equidade de Jain)',
    'Savings from community energy consumption':
      'Poupanças com o consumo de energia da comunidade',
    'Revenue from community energy sharing': 'Receita da partilha de energia da comunidade',
    'The community has already avoided 250 kg of CO₂':
      'A comunidade já evitou 250 kg de CO₂',
    'Low inequality across the community (Gini Coefficient)':
      'Baixa desigualdade na comunidade (Coeficiente de Gini)',
    'Jain’s Fairness Index (JFI) measures the equality of energy allocation among participants, ranging from 0 to 1. Values closer to 1 indicate a more equal distribution.':
      'O Índice de Equidade de Jain (JFI) mede a igualdade da distribuição de energia entre os participantes, numa escala de 0 a 1. Valores mais próximos de 1 indicam uma distribuição mais igualitária.',
    'Gini coefficient measures inequality in energy allocation, ranging from 0 to 1. A value of 0 represents perfect equality, while higher values indicate greater inequality.':
      'O Coeficiente de Gini mede a desigualdade na distribuição de energia, numa escala de 0 a 1. Um valor de 0 representa igualdade perfeita, enquanto valores mais altos indicam maior desigualdade.',

    // ---- Energy mode switcher ----
    'Individual Energy': 'Energia individual',
    'Community Energy': 'Energia da comunidade',

    // ---- Charts ----
    'Consumption and production': 'Consumo e produção',
    'select period': 'selecionar período',
    'Energy kWh': 'Energia kWh',
    '← Historical': '← Histórico',
    'Forecast →': 'Previsão →',
    "This is forecasted data — the selected period hasn't happened yet.":
      'Estes são dados previstos — o período selecionado ainda não ocorreu.',
    'Sample data': 'Dados de exemplo',
    Sample: 'Exemplo',
    'Your Consumption': 'O seu consumo',
    'Your Production': 'A sua produção',
    'Community Consumption': 'Consumo da comunidade',
    'Community Production': 'Produção da comunidade',
    Consumption: 'Consumo',
    Production: 'Produção',
    'Search participant': 'Pesquisar participante',
    'Up to {max} participants · {count} selected':
      'Até {max} participantes · {count} selecionado(s)',
    'No participants found.': 'Nenhum participante encontrado.',
    'Select at least one participant to see their consumption and production.':
      'Selecione pelo menos um participante para ver o seu consumo e produção.',
    'No energy data available yet.': 'Ainda não há dados de energia para mostrar.',

    // ---- Invoices page ----
    'Search invoice': 'Pesquisar fatura',
    'Search by name or date': 'Pesquisar por nome ou data',
    'File name': 'Nome do ficheiro',
    'Upload date': 'Data de carregamento',
    'No invoices found.': 'Nenhuma fatura encontrada.',

    // ---- Participants page / table ----
    'Loading participants…': 'A carregar participantes…',
    'Could not load participants: {error}': 'Não foi possível carregar os participantes: {error}',
    'Search by name, point of delivery code or role':
      'Pesquisar por nome, código do ponto de entrega ou função',
    'Search by name, role or country': 'Pesquisar por nome, função ou país',
    'Point of delivery code': 'Código do ponto de entrega',
    Supplier: 'Fornecedor',
    'Contracted Power': 'Potência contratada',
    Contact: 'Contacto',
    'Loading…': 'A carregar…',
    'Loading data…': 'A carregar dados…',
    Back: 'Voltar',
    Consumer: 'Consumidor',
    Prosumer: 'Prossumidor',

    // ---- Documents page ----
    'Search document': 'Pesquisar documento',
    'Search by name, format or date': 'Pesquisar por nome, formato ou data',
    Format: 'Formato',
    'No documents to show yet.': 'Ainda não há documentos para mostrar.',
    'No invoices to show yet.': 'Ainda não há faturas para mostrar.',
    to: 'a',
    'Something went wrong.': 'Algo correu mal.',
    'An unexpected error occurred. Please reload the page.':
      'Ocorreu um erro inesperado. Recarregue a página.',
    Reload: 'Recarregar',
    'Your password is managed by the identity provider.':
      'A sua palavra-passe é gerida pelo fornecedor de identidade.',
    'Manage password': 'Gerir palavra-passe',
    'Password management will be available soon.':
      'A gestão de palavra-passe estará disponível em breve.',
    'No documents found.': 'Nenhum documento encontrado.',
    'Upload document': 'Carregar documento',
    'Supported formats: PDF, DOC, DOCX, CSV, XLSX (max. 5 MB)':
      'Formatos suportados: PDF, DOC, DOCX, CSV, XLSX (máx. 5 MB)',
    Upload: 'Carregar',

    // ---- Educational tips ----
    'Understand your energy flow': 'Compreenda o seu fluxo de energia',
    'Knowing when and how your energy is produced and consumed helps you make more conscious decisions. Check your daily energy dashboard to identify when you produce more than you consume and use that insight to improve your behaviour within the community. Try shifting flexible usage like washing machines or charging devices to those peak production periods to maximise self-consumption and reduce dependency on the grid.':
      'Saber quando e como a sua energia é produzida e consumida ajuda-o a tomar decisões mais conscientes. Consulte o seu painel de energia diário para identificar quando produz mais do que consome e use essa informação para melhorar o seu comportamento dentro da comunidade. Tente deslocar consumos flexíveis como máquinas de lavar ou o carregamento de dispositivos para esses períodos de produção máxima, de forma a maximizar o autoconsumo e reduzir a dependência da rede.',
    'Use energy when it is cleanest': 'Use energia quando ela é mais limpa',
    'Energy impact is not only about how much you use but also when you use it. Try to run high consumption activities during periods when renewable energy is more available in the community. This helps reduce CO₂ emissions and increases the overall efficiency of the system.':
      'O impacto da energia não depende apenas de quanto usa, mas também de quando a usa. Tente realizar as atividades de maior consumo durante os períodos em que há mais energia renovável disponível na comunidade. Isto ajuda a reduzir as emissões de CO₂ e aumenta a eficiência global do sistema.',
    'Increase your self consumption': 'Aumente o seu autoconsumo',
    'The more energy you use directly from your own production, the more efficient your participation becomes. Monitor your production versus consumption and try to align your usage with your own energy generation instead of exporting too much to the grid.':
      'Quanta mais energia usar diretamente da sua própria produção, mais eficiente se torna a sua participação. Monitorize a sua produção face ao consumo e tente alinhar o seu consumo com a sua própria geração de energia em vez de exportar demasiado para a rede.',
    'Shift heavy appliances to off-peak hours':
      'Desloque os eletrodomésticos pesados para as horas de vazio',
    'Run washing machines, dishwashers and dryers outside peak demand hours to reduce strain on the grid and lower your costs.':
      'Use máquinas de lavar roupa, loiça e secar fora das horas de ponta para reduzir a pressão sobre a rede e diminuir os seus custos.',
    'Unplug devices on standby': 'Desligue da tomada os aparelhos em espera',
    'Chargers, TVs and game consoles draw power even when off. Unplugging them or using a power strip can cut phantom load.':
      'Os carregadores, televisores e consolas de jogos consomem energia mesmo quando desligados. Retirá-los da tomada ou usar uma extensão com interruptor pode reduzir o consumo fantasma.',
    'Switch to LED lighting': 'Mude para iluminação LED',
    'LED bulbs use up to 80% less energy than incandescent bulbs and last much longer, reducing both consumption and waste.':
      'As lâmpadas LED consomem até 80% menos energia do que as incandescentes e duram muito mais, reduzindo tanto o consumo como o desperdício.',
    'Set your thermostat a few degrees lower in winter':
      'Baixe o termóstato alguns graus no inverno',
    'Lowering your heating by just 1-2°C can noticeably cut energy use without a meaningful loss of comfort.':
      'Baixar o aquecimento apenas 1-2 °C pode reduzir visivelmente o consumo de energia sem uma perda de conforto significativa.',
    'Seal draughts around doors and windows':
      'Vede as correntes de ar à volta de portas e janelas',
    'Draught-proofing keeps warm air in during winter and cool air in during summer, reducing heating and cooling demand.':
      'A vedação mantém o ar quente dentro de casa no inverno e o ar fresco no verão, reduzindo a necessidade de aquecimento e arrefecimento.',
    'Monitor your usage patterns': 'Monitorize os seus padrões de consumo',
    'Reviewing your consumption regularly helps you spot unusual spikes and understand which habits make the biggest difference.':
      'Rever regularmente o seu consumo ajuda-o a detetar picos invulgares e a perceber que hábitos fazem a maior diferença.',
    'Share community resources when available':
      'Partilhe os recursos da comunidade quando disponíveis',
    'If you’re part of a community energy scheme, coordinating usage with neighbours can improve overall efficiency and savings.':
      'Se faz parte de um projeto de energia comunitária, coordenar o consumo com os vizinhos pode melhorar a eficiência global e as poupanças.',
  },
}

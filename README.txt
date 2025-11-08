
CodePourLesFlemmards - Projet complet
Contenu:
- src/ : code React (App.jsx, main.jsx, styles.css)
- public/ : index.html, questions_bank.json
- serverless/ : create-checkout-session.js, webhook.js (pour Vercel/Netlify)
- pdfs/ : Pack_Revision_Code_QCM_full.pdf (100 questions)

Instructions (simple):
1) Installer Node.js (version 18+)
2) Dans le dossier, lancer: npm install
3) Développer: npm run dev
4) Pour déployer: pousser sur GitHub et connecter à Vercel (deploy automatique)
5) Variables d'env (Vercel): STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET

Remplace PRICE_ID_PREMIUM and PRICE_ID_PDF in client App.jsx with tes price IDs Stripe.
Ajoute le code AdSense fourni par Google dans public/index.html aux emplacements ADSENSE_PLACEHOLDER_HEADER et ADSENSE_PLACEHOLDER_SIDEBAR.

import puppeteer from 'puppeteer';
import { createServer } from 'vite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Liste des routes à pré-rendre
const routes = [
  '/',
  '/services',
  '/contact',
  '/navette-aeroport-bruxelles-zaventem',
  '/navette-aeroport-charleroi',
  '/navette-aeroport-paris-cdg',
  '/blog',
  '/avis',
  '/faq',
  '/conditions-generales',
  '/navette-aeroport-depuis-charleroi',
  '/navette-aeroport-depuis-nalinnes',
  '/navette-aeroport-depuis-gerpinnes',
  '/navette-aeroport-depuis-couvin',
  '/navette-aeroport-depuis-chimay',
  '/navette-aeroport-depuis-thuin',
  '/navette-aeroport-depuis-walcourt',
  '/navette-aeroport-depuis-philippeville',
  '/navette-aeroport-depuis-beaumont',
  '/navette-aeroport-depuis-chatelet',
  '/navette-aeroport-depuis-fleurus',
  '/navette-aeroport-depuis-montigny-le-tilleul',
  '/blog/voyager-famille-avantages-navette',
  '/blog/pourquoi-arriver-3-4-heures-avant-vol-ete',
  '/blog/erreurs-frequentes-voyage-aeroport-spero-navette',
  '/blog/entreprises-navettes-professionnelles-tendance',
  '/blog/erreurs-voyageurs-comment-eviter',
  '/blog/heures-pointe-rentre-eviter-bouchons-trajet-aeroport',
  '/blog/reserver-navette-wallonie-avantages',
  '/blog/check-list-avant-depart-aeroport',
  // Pages anglaises (à retirer si EN_LIVE repasse à false dans src/data/enTransfers.js)
  '/en',
  '/en/charleroi-airport-to-brussels',
  '/en/charleroi-airport-to-bruges',
  '/en/charleroi-airport-to-ghent',
  '/en/charleroi-airport-to-antwerp',
  '/en/charleroi-airport-to-namur',
  '/en/charleroi-airport-to-pairi-daiza',
  '/en/charleroi-airport-to-dinant',
  '/en/charleroi-airport-to-waterloo',
  '/en/charleroi-airport-to-louvain-la-neuve',
  '/en/charleroi-airport-to-durbuy',
  '/en/charleroi-airport-to-leuven',
  '/en/charleroi-airport-to-liege',
  '/en/charleroi-airport-to-spa-francorchamps',
  '/en/charleroi-airport-to-luxembourg',
  '/it',
  '/it/aeroporto-charleroi-bruxelles',
  '/it/aeroporto-charleroi-bruges',
  '/it/aeroporto-charleroi-gand',
  '/it/aeroporto-charleroi-anversa',
  '/it/aeroporto-charleroi-namur',
  '/it/aeroporto-charleroi-pairi-daiza',
  '/it/aeroporto-charleroi-dinant',
  '/it/aeroporto-charleroi-waterloo',
  '/it/aeroporto-charleroi-louvain-la-neuve',
  '/it/aeroporto-charleroi-durbuy',
  '/it/aeroporto-charleroi-lovanio',
  '/it/aeroporto-charleroi-liegi',
  '/it/aeroporto-charleroi-spa-francorchamps',
  '/it/aeroporto-charleroi-lussemburgo',
  '/es',
  '/es/aeropuerto-charleroi-bruselas',
  '/es/aeropuerto-charleroi-brujas',
  '/es/aeropuerto-charleroi-gante',
  '/es/aeropuerto-charleroi-amberes',
  '/es/aeropuerto-charleroi-namur',
  '/es/aeropuerto-charleroi-pairi-daiza',
  '/es/aeropuerto-charleroi-dinant',
  '/es/aeropuerto-charleroi-waterloo',
  '/es/aeropuerto-charleroi-louvain-la-neuve',
  '/es/aeropuerto-charleroi-durbuy',
  '/es/aeropuerto-charleroi-lovaina',
  '/es/aeropuerto-charleroi-lieja',
  '/es/aeropuerto-charleroi-spa-francorchamps',
  '/es/aeropuerto-charleroi-luxemburgo',
  '/en/charleroi-airport-transfer-with-child-seats',
  '/en/charleroi-airport-minibus-transfer-groups',
  '/en/charleroi-airport-late-night-transfer',
  '/en/charleroi-airport-bus-train-or-private-transfer',
  '/it/transfer-aeroporto-charleroi-seggiolini-bambini',
  '/it/minibus-aeroporto-charleroi-gruppi',
  '/it/transfer-notturno-aeroporto-charleroi',
  '/it/aeroporto-charleroi-autobus-treno-o-transfer-privato',
  '/es/traslado-aeropuerto-charleroi-sillas-infantiles',
  '/es/minibus-aeropuerto-charleroi-grupos',
  '/es/traslado-nocturno-aeropuerto-charleroi',
  '/es/aeropuerto-charleroi-autobus-tren-o-traslado-privado',
  '/pt',
  '/pt/aeroporto-charleroi-bruxelas',
  '/pt/aeroporto-charleroi-bruges',
  '/pt/aeroporto-charleroi-gante'
];

/**
 * Nettoie le HTML généré par Puppeteer
 */
function cleanHTML(html) {
  let cleaned = html;

  // 1. Supprimer les scripts Vite de développement
  cleaned = cleaned.replace(/<script type="module" src="\/@vite\/client"><\/script>/g, '');
  cleaned = cleaned.replace(/<script type="module" src="\/@vite\/client">[\s\S]*?<\/script>/g, '');
  
  // 2. Remplacer localhost par l'URL de production
  cleaned = cleaned.replace(/http:\/\/localhost:5173/g, 'https://spero-navette.be');
  cleaned = cleaned.replace(/http:\/\/localhost:\d+/g, 'https://spero-navette.be');
  
  // 3. S'assurer que l'encodage UTF-8 est bien présent
  if (!cleaned.includes('charset="UTF-8"') && !cleaned.includes("charset='UTF-8'")) {
    cleaned = cleaned.replace('<head>', '<head>\n    <meta charset="UTF-8">');
  }

  return cleaned;
}

async function prerender() {
  console.log('🚀 Démarrage du prerendering...');

  // Créer un serveur de preview
  const server = await createServer({
    server: { port: 5173 },
    appType: 'spa',
    root: path.resolve(__dirname, 'build')
  });

  await server.listen();
  console.log('✅ Serveur démarré sur http://localhost:5173');

  // Lancer Puppeteer
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  // Pas de bandeau cookies dans les pages pré-rendues
  await page.evaluateOnNewDocument(() => { window.__PRERENDER__ = true; });

  // Définir l'encodage UTF-8
  await page.setExtraHTTPHeaders({
    'Accept-Charset': 'utf-8'
  });

  // Pré-rendre chaque route. La page d'accueil en dernier : sinon build/index.html (servi pour toutes
  // les autres URL) contiendrait déjà la page d'accueil française et les autres pages seraient
  // générées par-dessus (navigation et attributs mélangés, ex. menu FR sur les pages EN).
  const ordered = [...routes.filter((r) => r !== '/'), '/'];
  for (const route of ordered) {
    try {
      console.log(`📄 Prerendering ${route}...`);
      
      await page.goto(`http://localhost:5173${route}`, {
        waitUntil: 'networkidle0',
        timeout: 30000
      });

      // Attendre que React finisse de charger
      await page.waitForSelector('#root', { timeout: 10000 });
      // Attendre que la page demandée soit vraiment affichée (titre H1 + URL canonique de cette page)
      await page.waitForFunction((r) => {
        const canon = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
        const path = canon.replace(/^https?:\/\/[^/]+/, '') || '/';
        return document.querySelector('h1') && (path === r || path === r + '/');
      }, { timeout: 15000 }, route).catch(() => console.warn(`⚠️ ${route} : page incomplète, vérifier le rendu`));
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Récupérer le HTML
      let html = await page.content();

      // Nettoyer le HTML
      html = cleanHTML(html);

      // Créer le chemin du fichier
      let filePath;
      if (route === '/') {
        filePath = path.join(__dirname, 'build', 'index.html');
      } else {
        const dir = path.join(__dirname, 'build', route);
        fs.mkdirSync(dir, { recursive: true });
        filePath = path.join(dir, 'index.html');
      }

      // Sauvegarder le HTML avec encodage UTF-8
      fs.writeFileSync(filePath, html, { encoding: 'utf8' });
      console.log(`✅ ${route} sauvegardé`);

    } catch (error) {
      console.error(`❌ Erreur sur ${route}:`, error.message);
    }
  }

  await browser.close();
  await server.close();
  
  console.log('🎉 Prerendering terminé !');
}

prerender().catch(console.error);
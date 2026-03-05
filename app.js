const express = require('express');
const path = require('path');
const app = express();
const port = 3001;

// moteur d'afficharge
app.set('view engine', 'ejs');
app.set('views', 'vue');

// fichiers statiques (CSS, images, JS, etc. dans /vue)
app.use(express.static(path.join(__dirname, 'vue')));

// fichiers statiques publics (dont le CV dans /public)
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.status(200).render('index');
});
app.get('/index', (req, res) => {
  res.status(200).render('index');
});
app.get('/apropos', (req, res) => {
  res.status(200).render('apropos');
});
app.get('/contact', (req, res) => {
  res.status(200).render('contact');
});
//app.get('/projets', (req, res) => {
  //res.status(200).render('projets');
//});

// 404
app.use((req, res) => {
  const noms = 'oups vous avez entrer un url incorerect Veuillez vérifier l URL ou retourner à la page d accueil. ';
  res.status(404).render('erreur', { noms });
});

app.listen(port, () => {
  console.log(`serveur actif port ${port}`);
});
app.listen(port, () => {
  console.log(`votre application est disponible sur le port ${port}`);
});
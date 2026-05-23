function getData() {
  fetch('data.json')
    .then((response) => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then((data) => {
      /// EXAM: COMPLÉTEZ LE CODE ICI !
      console.log(data);




      // let h1 = document.getElementById("blog-title");
      // let infoName = rickAndMorty.info.name
      // console.log(h1, infoName);
      // h1.textContent = infoName;
      // TODO 1: REMPLIR LE HEADER

let headerContainer = document.querySelector('.header .container');
      let titre = document.getElementById('nom-journal')
      console.log(titre);
      let infoName = data.journal.nomJournal
      console.log(titre, infoName);
      titre.textContent = infoName;
      let logo = data.journal.logo;
      let logoHTML = `<img src="${logo}" alt="Logo ${infoName}" id="header-logo">`;
      headerContainer.insertAdjacentHTML("afterbegin", logoHTML);


      let accroche = document.getElementById('phrase-accroche')
      console.log(accroche);
      let rAccroche = data.journal.phraseAccroche
      console.log(accroche, rAccroche);
      accroche.textContent = rAccroche;






















      // TODO 2: REMPLIR LA NAVIGATION


      // let card = `  <div id="themes-nav" class="themes-nav">

      //                   

      //                 </div>`;


      //    let themeContainer = document.getElementById('themes-nav')
      // let theme = data.journal.themes;
      // console.log(theme);

      // theme.forEach(theme => {
      //   let nomTheme = theme.nom;
      //   // console.log(nomTheme);


      //   let themesnav = ` 

      //               <a class="nav-theme-btn" href="">${nomTheme}</a>

      //           `;

      //   themeContainer.insertAdjacentHTML("beforeend", themesnav);

      // });
      let themeContainer = document.getElementById('themes-nav')
      let theme = data.journal.themes;
      console.log(theme);

      theme.forEach(theme => {
        let nomTheme = theme.nom;

        // console.log(nomTheme);


        let themesnav = ` 
   
                    <button class="nav-theme-btn" id="btn-${nomTheme}" >${nomTheme}</button>
                    
                `;

        themeContainer.insertAdjacentHTML("beforeend", themesnav);

      });

      // let caractersArray = data.journal.themes;
      // console.log(caractersArray);

























      // TODO 3: REMPLIR L'ARTICLE PRINCIPAL
      // "articlePrincipal": {
      //     "titre": "Les dernières menaces cybernétiques et comment s'en protéger",
      //     "description": "Restez informé sur les tendances actuelles en matière de cybersécurité et apprenez à protéger vos données.",
      //     "date": "25 Avril 2024",
      //     "theme": "Cybersécurité",
      //     "image": "assets/images/image1.png"
      //   },
      let articlePrincipalContainer = document.getElementById('article-principal')



      // console.log(nomTheme);
      let titreArticleP = data.journal.articlePrincipal.titre;
      let descriptionArticleP = data.journal.articlePrincipal.description;
      let dateArticleP = data.journal.articlePrincipal.date;
      let themeArticleP = data.journal.articlePrincipal.theme;
      let imageArticleP = data.journal.articlePrincipal.image;
      let auteurArticleP = data.journal.articlePrincipal.prenom;
      console.log(titreArticleP);

      let articlePrincipal = ` 
     
                    <div id="article-principal">
            
          <img id="hero-image" src="${imageArticleP}" alt="${titreArticleP}">
             <div id="hero-info">
                <a class="theme-badge" href="">${themeArticleP}</a>
            <h2 id="hero-titre">${titreArticleP}</h2>
             <h3 id="hero-auteur">${auteurArticleP}</h3>
          <p id="hero-description">${descriptionArticleP}</p>
             <p class="date">${dateArticleP}</p>
            </div>
        </div>
                    
                `;

      articlePrincipalContainer.insertAdjacentHTML("beforeend", articlePrincipal);



      //  <section class="hero">
      //     <div class="container-full">
      //        <div id="article-principal">

      //           <img id="hero-image" src="assets/images/image2.png" alt="">
      //           <div id="hero-info">
      //              <a class="theme-badge" href="">Acgtualiter</a>
      //           <h2 id="hero-titre">qzfafzef</h2>
      //           <h3 id="hero-auteur">MAXIME</h3>
      //           <p id="hero-description">her=efjbuZEFBUIGUIBZEFUBGVEZUBGBZUI=zez</p>
      //           <p class="date"> 17 fevrier 2026</p>
      //           </div>
      //        </div>
      //     </div>
      //  </section>



























      // TODO 4: REMPLIR LA GRILLE D'ARTICLES


      /* <div class="article-card">
                     <img  src="assets/images/image3.jpg" alt="TITRE">
                     <div class="article-content">
                        <a class="theme-badge" href="">CATEGORIE</a>
                        <h3>TITRE</h3>
                        <h4 class="article-author">AUTEUR</h4>
                        
                     </div>
                  </div> */

      // "articles": [
      //     {
      //       "titre": "Attaques de ransomware en hausse : comment prévenir et réagir",
      //       "date": "20 Avril 2024",
      //       "theme": "Ransomware",
      //       "image": "assets/images/image2.png",
      //       "popularite": 33
      //     },
      let articlecard = data.journal.articles;
      articlecard.forEach(data => {


        let articleGrilleContainer = document.getElementById('articles-grid')
        let titreArticle = data.titre;
        let dateArticle = data.date;
        console.log(dateArticle);

        let themeArticle = data.theme;
        let imageArticle = data.image;
        let auteurArticle = data.auteur;
        let cardArticle = `
<div class="article-card">
               <img  src="${imageArticle}" alt="${titreArticle}">
               <div class="article-content">
                  <a class="theme-badge" href="">${themeArticle}</a>
                  <h3>${titreArticle}</h3>
                  <h4 class="article-author">${auteurArticle}</h4>
                  
               </div>
            </div
`

        articleGrilleContainer.insertAdjacentHTML("beforeend", cardArticle);
      });














      // TODO 5: REMPLIR LES THEMES
      // "themes": [
      //       {
      //         "nom": "Ransomware",
      //         "description": "Articles et conseils sur la prévention et la réaction aux attaques de ransomware."
      //       },
      //       {
      //         "nom": "Interview",
      //         "description": "Entretiens avec des experts en cybersécurité pour mieux comprendre les défis et les solutions."
      //       },
      //       {
      //         "nom": "Conseils",
      //         "description": "Conseils pratiques pour renforcer la sécurité en ligne des entreprises et des particuliers."
      //       },
      //       {
      //         "nom": "Analyse",
      //         "description": "Analyses approfondies des tendances et des techniques des cyberattaques actuelles."
      //       },
      //       {
      //         "nom": "Sensibilisation",
      //         "description": "Articles sur l'importance de la sensibilisation à la sécurité informatique et la formation des utilisateurs."
      //       }
      //    ],


      let themeCard = data.journal.themes;
      console.log(articlecard);
      themeCard.forEach(data => {
        let themeContainer = document.getElementById('themes-list')
        let nomTheme = data.nom;
        let descriptionTheme = data.description;
        let themeItem = `
 <div class="theme-item">
               <h3>${nomTheme}</h3>
               <p>${descriptionTheme}</p>
            </div>`;
        themeContainer.insertAdjacentHTML("beforeend", themeItem);

      });


















      // TODO 6: REMPLIR LES AUTEURS




      let auteurCard = data.journal.auteurs;
      // console.log(auteurcard);
      auteurCard.forEach(data => {
        let auteurContainer = document.getElementById('authors-list')
        let auteurName = data.prenom;
        let auteurRole = data.typeExperience;
        let auteurBio = data.presentation;
        let auteurPp = data.photo;

        let auteurItem = `
 <div class="author-card">
               <img class="author-image" src="${auteurPp}" alt="photo de ${auteurName}">
               <h3>${auteurName}</h3>
               <p class="author-role">${auteurRole}</p>
               <p class="author-bio">${auteurBio}</p>
            </div>`;


        auteurContainer.insertAdjacentHTML("beforeend", auteurItem);




      });







      // TODO 7: REMPLIR LE CALL TO ACTION



      let ctaContainer = document.getElementById('call-to-action');
      let texteAppelAction = data.journal.texteAppelAction;

      let ctaHTML = `
  <p>${texteAppelAction}</p>
  <button class="cta-button" id="cta-btn">S'inscrire à la newsletter</button>
`;

      ctaContainer.insertAdjacentHTML("beforeend", ctaHTML);


      /// FIN DU CODE

      // BONUS 1 : Alert sur le bouton CTA



      let ctaButton = document.getElementById('cta-btn');

      ctaButton.addEventListener("click", function () {
        alert("Merci pour votre inscription à notre newsletter ! Vous allez recevoir les dernières actualités sur la cybersécurité.");
      });


      // BONUS 2 : Filtrage par thème
      let articleGrilleContainer = document.getElementById('articles-grid');
      let articles = data.journal.articles;
      let themes = data.journal.themes;


      function afficherArticles(articlesFiltres) {

        articleGrilleContainer.innerHTML = '';

        articlesFiltres.forEach(article => {
          let cardArticle = `
      <div class="article-card">
        <img src="${article.image}" alt="${article.titre}">
        <div class="article-content">
          <a class="theme-badge" href="">${article.theme}</a>
          <h3>${article.titre}</h3>
          <h4 class="article-author">${article.auteur}</h4>
        </div>
      </div>
    `;
          articleGrilleContainer.insertAdjacentHTML("beforeend", cardArticle);
        });
      }

      themes.forEach(theme => {
        let bouton = document.getElementById(`btn-${theme.nom}`);

        bouton.addEventListener("click", function () {


          document.querySelectorAll('.nav-theme-btn').forEach(btn => {
            btn.classList.remove('active');
          });


          if (this.classList.contains('active')) {
            this.classList.remove('active');
            afficherArticles(articles);
          } else {

            this.classList.add('active');

            let articlesFiltres = articles.filter(article => {
              return article.theme === theme.nom;
            });

            afficherArticles(articlesFiltres);
          }
        });
      });





      //  let articlecard = data.journal.articles;
      //       articlecard.forEach(data => {


      //         let articleGrilleContainer = document.getElementById('articles-grid')
      //         let titreArticle = data.titre;
      //         let dateArticle = data.date;
      //         console.log(dateArticle);

      //         let themeArticle = data.theme;
      //         let imageArticle = data.image;
      //         let auteurArticle = data.auteur;
      //         let cardArticle = `
      // <div class="article-card">
      //                <img  src="${imageArticle}" alt="${titreArticle}">
      //                <div class="article-content">
      //                   <a class="theme-badge" href="">${themeArticle}</a>
      //                   <h3>${titreArticle}</h3>
      //                   <h4 class="article-author">${auteurArticle}</h4>

      //                </div>
      //             </div
      // `

      //         articleGrilleContainer.insertAdjacentHTML("beforeend", cardArticle);
      //       });









      // BONUS 3 : Tri par popularité
    })
    .catch((error) => console.error('Erreur lors de la lecture des données :', error));
}

getData();

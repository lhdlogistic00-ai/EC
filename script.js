// Redéfinition de console pour capturer les logs
const originalConsole = {
    log: console.log,
    error: console.error,
    time: console.time,
    timeEnd: console.timeEnd
};

const timers = {};

function captureConsole(outputId) {
    const output = document.getElementById(outputId);
    
    console.log = function(...args) {
        const message = args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : arg
        ).join(' ');
        output.textContent += message + '\n';
        originalConsole.log.apply(console, args);
    };
    
    console.error = function(...args) {
        const message = args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : arg
        ).join(' ');
        output.textContent += '❌ ' + message + '\n';
        originalConsole.error.apply(console, args);
    };
    
    console.time = function(label) {
        timers[label] = Date.now();
        originalConsole.time.apply(console, arguments);
    };
    
    console.timeEnd = function(label) {
        if (timers[label]) {
            const duration = Date.now() - timers[label];
            output.textContent += `⏱️ ${label}: ${duration}ms\n`;
            delete timers[label];
        }
        originalConsole.timeEnd.apply(console, arguments);
    };
}

function restoreConsole() {
    console.log = originalConsole.log;
    console.error = originalConsole.error;
    console.time = originalConsole.time;
    console.timeEnd = originalConsole.timeEnd;
}

function clearOutput(outputId) {
    document.getElementById(outputId).textContent = '';
}

// ========== DÉBUT DU CODE À COMPLÉTER PAR L'ÉTUDIANT ==========

// EXERCICE 1.1
function recupererUtilisateur(id, callback) {
    console.log("Recherche de l'utilisateur " + id + "...");
    
    const utilisateur = {
        id: id,
        nom: "Alami",
        prenom: "Fatima",
        ville: "Casablanca"
    };
    
    // TODO: Votre code ici
    // Utilisez setTimeout avec un délai de 2000ms
    setTimeout(() => {
        callback(utilisateur);
    }, 2000);

}

function exercice1_1() {
    captureConsole('output1_1');
    
    // Test de votre fonction
    recupererUtilisateur(1, function(utilisateur) {
        console.log("Utilisateur trouvé:", utilisateur);
    });
    
    setTimeout(restoreConsole, 3000);
}

// EXERCICE 1.2
function recupererUtilisateurAvecErreur(id, callback) {
    setTimeout(() => {
        const utilisateur = {
            id: id,
            nom: "Bennani",
            prenom: "Mohammed",
            email: "m.bennani@example.ma"
        };
        
        // TODO: Votre code ici
        if (id <= 0) {
            callback(new Error("ID invalide"));
        } else {
            callback(null, utilisateur);
        }
        
    }, 1000);
}

function exercice1_2() {
    // Efface la zone de sortie avant chaque exécution pour éviter les doublons
    clearOutput('output1_2');
    captureConsole('output1_2');
    
    // Test avec ID valide
    recupererUtilisateurAvecErreur(1, function(err, utilisateur) {
        if (err) {
            console.error("Erreur:", err.message);
        } else {
            console.log("Succès:", utilisateur);
        }
    });
    
    // Test avec ID invalide
    recupererUtilisateurAvecErreur(-1, function(err, utilisateur) {
        if (err) {
            console.error("Erreur:", err.message);
        } else {
            console.log("Succès:", utilisateur);
        }
    });
    
    setTimeout(restoreConsole, 3000);
}

// EXERCICE 2.1
function recupererUtilisateurAPI(userId, callback) {
    const xhr = new XMLHttpRequest();
    
    console.log("Envoi de la requête pour l'utilisateur " + userId);
    
    // TODO: Votre code ici
    const url = `https://jsonplaceholder.typicode.com/users/${userId}`;
    xhr.open('GET', url, true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                try {
                    const data = JSON.parse(xhr.responseText);
                    callback(data);
                } catch (e) {
                    console.error('Erreur de parsing JSON', e);
                }
            } else {
                console.error('Erreur HTTP', xhr.status);
            }
        }
    };
    xhr.send();
}

function exercice2_1() {
    captureConsole('output2_1');
    
    recupererUtilisateurAPI(1, function(utilisateur) {
        console.log("Données reçues:", utilisateur);
    });
    
    setTimeout(restoreConsole, 3000);
}

// EXERCICE 3.1
function recupererUtilisateur_cb(id, callback) {
    setTimeout(() => {
        callback({
            id: id,
            nom: "El Idrissi",
            prenom: "Amina",
            ville: "Rabat"
        });
    }, 1000);
}

function recupererPosts(userId, callback) {
    setTimeout(() => {
        callback([
            { id: 1, titre: "Introduction à Node.js", userId: userId },
            { id: 2, titre: "Les Promises en JavaScript", userId: userId }
        ]);
    }, 1000);
}

function recupererCommentaires(postId, callback) {
    setTimeout(() => {
        callback([
            { id: 1, texte: "Excellent article!", auteur: "Khadija" },
            { id: 2, texte: "Très instructif", auteur: "Hassan" }
        ]);
    }, 1000);
}

function demonstrationCallbackHell() {
    console.log("Début de la récupération des données...");
    
    // Exemple d'appel en cascade (callback hell)
    recupererUtilisateur_cb(1, function(utilisateur) {
        console.log('Utilisateur:', utilisateur);
        recupererPosts(utilisateur.id, function(posts) {
            console.log('Posts:', posts);
            if (posts.length > 0) {
                recupererCommentaires(posts[0].id, function(commentaires) {
                    console.log('Commentaires du premier post:', commentaires);
                });
            }
        });
    });
}

function exercice3_1() {
    captureConsole('output3_1');
    demonstrationCallbackHell();
    setTimeout(restoreConsole, 5000);
}

// EXERCICE 4.1
function recupererUtilisateurAvecFetch(userId) {
    // TODO: Votre code ici
    const url = `https://jsonplaceholder.typicode.com/users/${userId}`;
    return fetch(url)
        .then(response => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return response.json();
        });
}

function exercice4_1() {
    captureConsole('output4_1');
    
    recupererUtilisateurAvecFetch(2)
        .then(utilisateur => {
            console.log("Utilisateur récupéré:", utilisateur);
        })
        .catch(erreur => {
            console.error("Erreur:", erreur.message);
        });
    
    setTimeout(restoreConsole, 3000);
}

// EXERCICE 5.1
function recupererUtilisateurPromise(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: id,
                nom: "Tazi",
                prenom: "Omar",
                profession: "Ingénieur"
            });
        }, 1000);
    });
}

function recupererPostsPromise(userId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, titre: "Les bases de MongoDB", userId },
                { id: 2, titre: "Redis pour les débutants", userId }
            ]);
        }, 1000);
    });
}

function recupererCommentairesPromise(postId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, texte: "Super article!", auteur: "Youssef" },
                { id: 2, texte: "Merci pour le partage", auteur: "Salma" }
            ]);
        }, 1000);
    });
}

function demonstrationPromiseChain() {
    console.log("Début avec les Promesses...");
    
    recupererUtilisateurPromise(1)
        .then(utilisateur => {
            console.log('Utilisateur:', utilisateur);
            return recupererPostsPromise(utilisateur.id);
        })
        .then(posts => {
            console.log('Posts:', posts);
            if (posts.length > 0) {
                return recupererCommentairesPromise(posts[0].id);
            }
            return [];
        })
        .then(commentaires => {
            console.log('Commentaires:', commentaires);
        })
        .catch(erreur => {
            console.error('Erreur dans la chaîne de promesses:', erreur.message);
        });
}

function exercice5_1() {
    captureConsole('output5_1');
    demonstrationPromiseChain();
    setTimeout(restoreConsole, 5000);
}

// EXERCICE 6.1
function recupererProfil(userId) {
    return new Promise((resolve) => {
        const delai = Math.random() * 2000 + 500;
        setTimeout(() => {
            const noms = ["Zahiri", "Mansouri", "Berrada", "Alaoui", "Benjelloun"];
            const prenoms = ["Nadia", "Leila", "Karim", "Sofia", "Ahmed"];
            resolve({
                id: userId,
                nom: noms[userId - 1],
                prenom: prenoms[userId - 1],
                delai: Math.round(delai)
            });
        }, delai);
    });
}

function demonstrationPromiseAll() {
    // Version séquentielle
    console.log("Version séquentielle :");
    console.time("Durée séquentielle");
    recupererProfil(1)
        .then(p1 => recupererProfil(2).then(p2 => recupererProfil(3).then(p3 => [p1,p2,p3])))
        .then(resultats => {
            console.timeEnd("Durée séquentielle");
            console.log('Résultats séquentiels:', resultats);

            // Version parallèle
            console.log('\nVersion parallèle :');
            console.time("Durée parallèle");
            return Promise.all([recupererProfil(1), recupererProfil(2), recupererProfil(3)]);
        })
        .then(parallele => {
            console.timeEnd("Durée parallèle");
            console.log('Résultats parallèles:', parallele);
        });
}

function exercice6_1() {
    captureConsole('output6_1');
    demonstrationPromiseAll();
    setTimeout(restoreConsole, 10000);
}

// EXERCICE 7.1
function obtenirDonnees(type, id) {
    const donnees = {
        utilisateur: { 
            id: 1, 
            nom: "Rachidi", 
            prenom: "Amal", 
            role: "Chef de projet" 
        },
        projet: { 
            id: 1, 
            nom: "Migration Cloud", 
            status: "En cours",
            progression: 75
        },
        taches: [
            { id: 1, titre: "Configuration serveurs", fait: true },
            { id: 2, titre: "Migration base de données", fait: true },
            { id: 3, titre: "Tests de performance", fait: false },
            { id: 4, titre: "Documentation", fait: false }
        ]
    };
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (donnees[type]) {
                resolve(donnees[type]);
            } else {
                reject(new Error("Type de données inconnu"));
            }
        }, 800);
    });
}

async function afficherTableauDeBord() {
    console.log("Chargement du tableau de bord...");
    
    try {
        const utilisateur = await obtenirDonnees('utilisateur');
        const projet = await obtenirDonnees('projet');
        const taches = await obtenirDonnees('taches');

        console.log('Utilisateur:', utilisateur);
        console.log('Projet:', projet);
        console.log('Tâches:', taches);

        console.log(`Résumé: ${utilisateur.prenom} ${utilisateur.nom} - Projet: ${projet.nom} (${projet.progression}%)`);
    } catch (erreur) {
        console.error("Erreur lors du chargement:", erreur.message);
    }
}

function exercice7_1() {
    captureConsole('output7_1');
    afficherTableauDeBord();
    setTimeout(restoreConsole, 5000);
}

// EXERCICE 8.1
async function fetchAvecGestionErreur(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (erreur) {
        // Distinction simple des erreurs réseau vs autres
        if (erreur instanceof TypeError) {
            throw new Error('Erreur réseau ou URL invalide');
        }
        throw erreur;
    }
}

async function testerGestionErreurs() {
    const urls = [
        'https://jsonplaceholder.typicode.com/users/1',
        'https://jsonplaceholder.typicode.com/users/9999',
        'https://api-inexistante-xyz123.com/test'
    ];
    
    for (const url of urls) {
        console.log(`\nTest avec : ${url}`);
        try {
            const donnees = await fetchAvecGestionErreur(url);
            console.log('✓ Succès:', donnees);
        } catch (erreur) {
            console.error('✗ Erreur:', erreur.message);
        }
    }
}

function exercice8_1() {
    captureConsole('output8_1');
    testerGestionErreurs();
    setTimeout(restoreConsole, 5000);
}

// EXERCICE 9.1 - Dashboard
let intervalId = null;
let isRunning = false;

async function obtenirStatistiques() {
    const delai = Math.random() * 1000 + 200;
    const debut = Date.now();
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.1) {
                reject(new Error("Erreur serveur"));
            } else {
                resolve({
                    utilisateursActifs: Math.floor(Math.random() * 100) + 50,
                    messagesAujourdhui: Math.floor(Math.random() * 1000) + 200,
                    tempsReponse: Date.now() - debut
                });
            }
        }, delai);
    });
}

async function mettreAJourDashboard() {
    try {
        const stats = await obtenirStatistiques();
        document.getElementById('activeUsers').textContent = stats.utilisateursActifs;
        document.getElementById('todayMessages').textContent = stats.messagesAujourdhui;
        document.getElementById('apiTime').textContent = stats.tempsReponse + 'ms';
    } catch (erreur) {
        console.error('Erreur dashboard:', erreur.message);
    }
}

function demarrerDashboard() {
    if (isRunning) return;
    isRunning = true;
    mettreAJourDashboard();
    intervalId = setInterval(mettreAJourDashboard, 3000);
}

function arreterDashboard() {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
    isRunning = false;
}

function rafraichirMaintenant() {
    if (isRunning) {
        mettreAJourDashboard();
    } else {
        console.log("Le dashboard doit être démarré d'abord");
    }
}

// ========== FIN DU CODE À COMPLÉTER ==========

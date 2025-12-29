/**
 * MULTITECH34 - JAVASCRIPT PRODUCTION
 * Version: 5.0
 * Auteur: Bastien Ferrer
 * 
 * Code nettoyÃƒÆ’Ã‚Â© et optimisÃƒÆ’Ã‚Â© pour la production
 */

(function() {
    'use strict';

    // =========================================
    // CONFIGURATION
    // =========================================
    const CONFIG = {
        phone: '06 49 95 52 98',
        phoneLink: 'tel:0649955298',
        email: 'Multitech34000@gmail.com',
        company: 'Multitech34',
        owner: 'Bastien',
        headerOffset: 100,
        madisonDelay: 8000, // DÃƒÆ’Ã‚Â©lai avant ouverture auto du chat (8s)
        typingDelay: 1200   // DÃƒÆ’Ã‚Â©lai de frappe simulÃƒÆ’Ã‚Â©
    };

    // =========================================
    // INITIALISATION AU CHARGEMENT
    // =========================================
    document.addEventListener('DOMContentLoaded', () => {
        initMobileMenu();
        initSmoothScroll();
        initMadisonAI();
        initLazyLoading();
        console.log(`ÃƒÂ¢Ã…â€œÃ¢â‚¬Â¦ ${CONFIG.company} v5.0 - SystÃƒÆ’Ã‚Â¨me initialisÃƒÆ’Ã‚Â©`);
    });

    // =========================================
    // 1. MENU MOBILE
    // =========================================
    function initMobileMenu() {
        const btn = document.getElementById('mobile-menu-button');
        const menu = document.getElementById('mobile-menu');
        
        if (!btn || !menu) return;

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = !menu.classList.contains('hidden');
            
            menu.classList.toggle('hidden');
            updateMenuIcon(btn, !isOpen);
        });

        // Fermer en cliquant ailleurs
        document.addEventListener('click', (e) => {
            if (!menu.contains(e.target) && !btn.contains(e.target)) {
                if (!menu.classList.contains('hidden')) {
                    menu.classList.add('hidden');
                    updateMenuIcon(btn, false);
                }
            }
        });

        // Fermer avec Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
                menu.classList.add('hidden');
                updateMenuIcon(btn, false);
            }
        });
    }

    function updateMenuIcon(btn, isOpen) {
        const icon = btn.querySelector('i');
        if (!icon) return;
        
        icon.classList.remove(isOpen ? 'fa-bars' : 'fa-times');
        icon.classList.add(isOpen ? 'fa-times' : 'fa-bars');
    }

    // =========================================
    // 2. SCROLL FLUIDE
    // =========================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#' || targetId === '#!') return;
                
                const targetElement = document.querySelector(targetId);
                if (!targetElement) return;

                e.preventDefault();
                
                const offsetPosition = targetElement.getBoundingClientRect().top 
                    + window.pageYOffset 
                    - CONFIG.headerOffset;
        
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Fermer le menu mobile si ouvert
                const menu = document.getElementById('mobile-menu');
                if (menu && !menu.classList.contains('hidden')) {
                    menu.classList.add('hidden');
                }
            });
        });
    }

    // =========================================
    // 3. MADISON AI - ASSISTANT VIRTUEL
    // =========================================
    
    // Base de connaissances professionnelle
    const KNOWLEDGE_BASE = [
        {
            keywords: ['urgence', 'fuite', 'inondation', 'eau partout', 'catastrophe', 'vite'],
            response: `ÃƒÂ°Ã…Â¸Ã…Â¡Ã‚Â¨ <strong>Urgence dÃƒÆ’Ã‚Â©tectÃƒÆ’Ã‚Â©e !</strong><br>
                N'attendez pas, appelez immÃƒÆ’Ã‚Â©diatement ${CONFIG.owner} :<br>
                <a href="${CONFIG.phoneLink}" class="font-bold text-red-600 text-lg">${CONFIG.phone}</a><br>
                <span class="text-xs text-gray-500">Intervention 24h/24, 7j/7</span>`,
            priority: 10
        },
        {
            keywords: ['prix', 'tarif', 'combien', 'devis', 'coÃƒÆ’Ã‚Â»t', 'budget', 'cher'],
            response: `ÃƒÂ°Ã…Â¸Ã¢â‚¬â„¢Ã‚Â° Excellente question ! Voici nos tarifs indicatifs :<br><br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ <strong>Diagnostic urgence :</strong> 89ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ TTC<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ <strong>Entretien chaudiÃƒÆ’Ã‚Â¨re :</strong> dÃƒÆ’Ã‚Â¨s 99ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬/an<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ <strong>Entretien clim :</strong> dÃƒÆ’Ã‚Â¨s 89ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬<br><br>
                ${CONFIG.owner} prÃƒÆ’Ã‚Â©fÃƒÆ’Ã‚Â¨re toujours voir sur place avant de chiffrer prÃƒÆ’Ã‚Â©cisÃƒÆ’Ã‚Â©ment. 
                <a href="contact.html" class="text-primary font-bold">Demandez un devis gratuit</a> !`
        },
        {
            keywords: ['climatisation', 'clim', 'split', 'gainable', 'froid', 'chaud'],
            response: `ÃƒÂ¢Ã‚ÂÃ¢â‚¬Å¾ÃƒÂ¯Ã‚Â¸Ã‚Â <strong>Climatisation ?</strong> Vous ÃƒÆ’Ã‚Âªtes au bon endroit !<br><br>
                ${CONFIG.owner} installe et entretient :<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Mono-split & Multi-split<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Gainable (luxe invisible)<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Clim rÃƒÆ’Ã‚Â©versible chaud/froid<br><br>
                <strong>SpÃƒÆ’Ã‚Â©cialitÃƒÆ’Ã‚Â© :</strong> Traitement anti-corrosion pour le littoral ÃƒÂ°Ã…Â¸Ã…â€™Ã…Â <br>
                <a href="climatisation.html" class="text-primary font-bold">En savoir plus ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢</a>`
        },
        {
            keywords: ['chauffage', 'chaudiÃƒÆ’Ã‚Â¨re', 'radiateur', 'pac', 'pompe ÃƒÆ’Ã‚Â  chaleur', 'froid chez moi'],
            response: `ÃƒÂ°Ã…Â¸Ã¢â‚¬ÂÃ‚Â¥ <strong>ProblÃƒÆ’Ã‚Â¨me de chauffage ?</strong><br><br>
                ${CONFIG.owner} est certifiÃƒÆ’Ã‚Â© <strong>RGE QualiPAC</strong>. Il s'occupe de :<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Entretien chaudiÃƒÆ’Ã‚Â¨re gaz (obligatoire)<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Installation pompe ÃƒÆ’Ã‚Â  chaleur<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ DÃƒÆ’Ã‚Â©sembouage radiateurs<br><br>
                <a href="chauffage.html" class="text-primary font-bold">Voir les solutions ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢</a>`
        },
        {
            keywords: ['calcaire', 'adoucisseur', 'tartre', 'eau dure', 'blanc', 'entartrÃƒÆ’Ã‚Â©'],
            response: `ÃƒÂ°Ã…Â¸Ã…Â¡Ã‚Â° <strong>Le calcaire, ce flÃƒÆ’Ã‚Â©au !</strong><br><br>
                ÃƒÆ’Ã¢â€šÂ¬ Montpellier/Lattes, l'eau est trÃƒÆ’Ã‚Â¨s dure (TH > 30Ãƒâ€šÃ‚Â°f). RÃƒÆ’Ã‚Â©sultat :<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Robinetterie qui blanchit<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Chauffe-eau qui claque prÃƒÆ’Ã‚Â©maturÃƒÆ’Ã‚Â©ment<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Peau qui tire<br><br>
                <strong>Solution :</strong> Adoucisseur volumÃƒÆ’Ã‚Â©trique posÃƒÆ’Ã‚Â© par ${CONFIG.owner}.<br>
                <a href="plomberie.html" class="text-primary font-bold">ProtÃƒÆ’Ã‚Â©gez votre maison ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢</a>`
        },
        {
            keywords: ['sel', 'mer', 'littoral', 'rouille', 'corrosion', 'palavas', 'grande-motte', 'grau'],
            response: `ÃƒÂ°Ã…Â¸Ã…â€™Ã…Â  <strong>Vous ÃƒÆ’Ã‚Âªtes en bord de mer ?</strong><br><br>
                L'air salin attaque les clims standards en 3 ans !<br>
                ${CONFIG.owner} installe du matÃƒÆ’Ã‚Â©riel traitÃƒÆ’Ã‚Â© <strong>"Blue Fin"</strong> anti-corrosion.<br><br>
                <a href="littoral.html" class="text-primary font-bold">Solutions littoral ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢</a>`
        },
        {
            keywords: ['boue', 'radiateur froid', 'dÃƒÆ’Ã‚Â©sembouage', 'circuit', 'bas froid'],
            response: `ÃƒÂ¢Ã¢â€žÂ¢Ã‚Â¨ÃƒÂ¯Ã‚Â¸Ã‚Â <strong>Radiateur froid en bas ?</strong><br><br>
                C'est de la boue (oxydes mÃƒÆ’Ã‚Â©talliques) qui s'accumule. ConsÃƒÆ’Ã‚Â©quences :<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ +15% sur la facture<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Usure prÃƒÆ’Ã‚Â©maturÃƒÆ’Ã‚Â©e de la chaudiÃƒÆ’Ã‚Â¨re<br><br>
                <strong>Solution :</strong> DÃƒÆ’Ã‚Â©sembouage hydrodynamique par ${CONFIG.owner}.<br>
                <a href="chauffage.html" class="text-primary font-bold">En savoir plus ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢</a>`
        },
        {
            keywords: ['lattes', 'montpellier', 'mauguio', 'pÃƒÆ’Ã‚Â©rols', 'secteur', 'zone', 'oÃƒÆ’Ã‚Â¹', 'intervient'],
            response: `ÃƒÂ°Ã…Â¸Ã¢â‚¬Å“Ã‚Â <strong>Zone d'intervention :</strong><br><br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ <strong>Base :</strong> Lattes (intervention < 30min)<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Montpellier et mÃƒÆ’Ã‚Â©tropole<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Littoral : Palavas ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢ Grau-du-Roi<br><br>
                <a href="lattes.html" class="text-primary font-bold">Voir les zones ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢</a>`
        },
        {
            keywords: ['syndic', 'copropriÃƒÆ’Ã‚Â©tÃƒÆ’Ã‚Â©', 'bailleur', 'agence', 'locataire', 'professionnel'],
            response: `ÃƒÂ°Ã…Â¸Ã‚ÂÃ‚Â¢ <strong>Vous ÃƒÆ’Ã‚Âªtes un professionnel ?</strong><br><br>
                ${CONFIG.owner} propose des <strong>contrats d'astreinte</strong> pour syndics et bailleurs :<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Intervention prioritaire 24/7<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Rapport photo immÃƒÆ’Ã‚Â©diat<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Tarifs nÃƒÆ’Ã‚Â©gociÃƒÆ’Ã‚Â©s<br><br>
                <a href="depannage.html" class="text-primary font-bold">Offres pros ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢</a>`
        },
        {
            keywords: ['kit', 'diy', 'moi-mÃƒÆ’Ã‚Âªme', 'produit', 'acheter', 'boutique'],
            response: `ÃƒÂ°Ã…Â¸Ã‚Â§Ã‚Â° <strong>Envie de le faire vous-mÃƒÆ’Ã‚Âªme ?</strong><br><br>
                DÃƒÆ’Ã‚Â©couvrez nos kits DIY professionnels :<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Kit entretien clim : 39ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Kit urgence plomberie : 29ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ VidÃƒÆ’Ã‚Â©o tuto incluse !<br><br>
                <a href="boutique.html" class="text-primary font-bold">Voir la boutique ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢</a>`
        },
        {
            keywords: ['contrat', 'entretien', 'annuel', 'maintenance', 'abonnement'],
            response: `ÃƒÂ°Ã…Â¸Ã¢â‚¬Å“Ã¢â‚¬Â¹ <strong>Contrats d'entretien annuels :</strong><br><br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ ChaudiÃƒÆ’Ã‚Â¨re gaz : 99ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬/an<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Clim rÃƒÆ’Ã‚Â©versible : 129ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬/an<br>
                ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Pack maison complÃƒÆ’Ã‚Â¨te : 279ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬/an<br><br>
                <strong>Avantage :</strong> -15% sur tous les dÃƒÆ’Ã‚Â©pannages !<br>
                <a href="boutique.html#services" class="text-primary font-bold">Souscrire ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢</a>`
        },
        {
            keywords: ['bonjour', 'salut', 'hello', 'coucou', 'hey', 'bonsoir'],
            response: `Bonjour ! ÃƒÂ°Ã…Â¸Ã¢â‚¬ËœÃ¢â‚¬Â¹<br><br>
                Je suis Madison, l'assistante virtuelle de ${CONFIG.owner}.<br>
                Comment puis-je vous aider aujourd'hui ?<br><br>
                <em class="text-xs text-gray-500">Tapez votre question ou dÃƒÆ’Ã‚Â©crivez votre problÃƒÆ’Ã‚Â¨me...</em>`
        },
        {
            keywords: ['merci', 'super', 'gÃƒÆ’Ã‚Â©nial', 'parfait', 'top'],
            response: `Avec plaisir ! ÃƒÂ°Ã…Â¸Ã‹Å“Ã…Â <br><br>
                N'hÃƒÆ’Ã‚Â©sitez pas si vous avez d'autres questions.<br>
                Et si vous voulez parler directement ÃƒÆ’Ã‚Â  ${CONFIG.owner} :<br>
                <a href="${CONFIG.phoneLink}" class="font-bold text-primary">${CONFIG.phone}</a>`
        }
    ];

    let isChatOpen = false;

    function initMadisonAI() {
        // Ouvrir automatiquement aprÃƒÆ’Ã‚Â¨s un dÃƒÆ’Ã‚Â©lai (si pas dÃƒÆ’Ã‚Â©jÃƒÆ’Ã‚Â  vu)
        if (!sessionStorage.getItem('madison_shown')) {
            setTimeout(() => {
                if (!isChatOpen) {
                    // On ne force plus l'ouverture, juste on garde le bouton visible
                    // L'utilisateur cliquera s'il veut
                }
            }, CONFIG.madisonDelay);
        }

        // Gestion de la touche EntrÃƒÆ’Ã‚Â©e
        document.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && document.activeElement.id === 'madisonInput') {
                window.sendMessage();
            }
        });
    }

    // Fonction globale : Toggle chat
    window.toggleMadison = function() {
        const chat = document.getElementById('madisonChat');
        const messages = document.getElementById('madisonMessages');
        
        if (!chat || !messages) return;

        isChatOpen = !isChatOpen;
        chat.classList.toggle('active');
        sessionStorage.setItem('madison_shown', 'true');

        // Message de bienvenue si premier affichage
        if (isChatOpen && messages.children.length === 0) {
            addMessage(
                `Bonjour ! ÃƒÂ°Ã…Â¸Ã¢â‚¬ËœÃ¢â‚¬Â¹ Je suis <strong>Madison</strong>, l'assistante virtuelle de ${CONFIG.owner}.<br><br>
                Une fuite ? Un projet clim ? Dites-moi tout, je vous oriente !`,
                'madison'
            );
        }
    };

    // Fonction globale : Envoyer message
    window.sendMessage = function() {
        const input = document.getElementById('madisonInput');
        if (!input) return;

        const text = input.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        input.value = '';
        
        processMessage(text);
    };

    // Traitement du message utilisateur
    function processMessage(text) {
        showTyping();
        
        setTimeout(() => {
            hideTyping();
            
            const lowerText = text.toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, ''); // Supprime les accents pour la recherche

            // Chercher la meilleure correspondance
            let bestMatch = null;
            let bestScore = 0;

            for (const item of KNOWLEDGE_BASE) {
                const score = item.keywords.reduce((acc, keyword) => {
                    const normalizedKeyword = keyword.toLowerCase()
                        .normalize('NFD')
                        .replace(/[\u0300-\u036f]/g, '');
                    return acc + (lowerText.includes(normalizedKeyword) ? 1 : 0);
                }, 0);

                // Bonus pour prioritÃƒÆ’Ã‚Â©
                const finalScore = score + (item.priority || 0);

                if (finalScore > bestScore) {
                    bestScore = finalScore;
                    bestMatch = item;
                }
            }

            if (bestMatch && bestScore > 0) {
                addMessage(bestMatch.response, 'madison');
            } else {
                // RÃƒÆ’Ã‚Â©ponse par dÃƒÆ’Ã‚Â©faut
                addMessage(
                    `ÃƒÂ°Ã…Â¸Ã‚Â¤Ã¢â‚¬Â Je ne suis pas certaine de bien comprendre...<br><br>
                    Pour une rÃƒÆ’Ã‚Â©ponse prÃƒÆ’Ã‚Â©cise, le mieux est d'appeler ${CONFIG.owner} directement :<br>
                    <a href="${CONFIG.phoneLink}" class="font-bold text-primary text-lg">${CONFIG.phone}</a><br><br>
                    <span class="text-xs text-gray-500">Ou essayez de reformuler votre question !</span>`,
                    'madison'
                );
            }
        }, CONFIG.typingDelay);
    }

    // Afficher un message dans le chat
    function addMessage(html, sender) {
        const container = document.getElementById('madisonMessages');
        if (!container) return;

        const div = document.createElement('div');
        div.className = `flex mb-4 ${sender === 'user' ? 'justify-end' : 'justify-start'}`;
        
        const avatar = sender === 'madison' 
            ? `<div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs mr-2 shrink-0 shadow-sm">M</div>` 
            : '';

        const bubbleClass = sender === 'user' 
            ? 'bg-primary text-white rounded-br-none' 
            : 'bg-gray-100 text-gray-800 rounded-bl-none';

        div.innerHTML = `
            ${avatar}
            <div class="message-bubble p-3 rounded-2xl text-sm max-w-[85%] shadow-sm ${bubbleClass}">
                ${html}
            </div>
        `;
        
        container.appendChild(div);
        container.scrollTop = container.scrollHeight;
    }

    // Indicateur de frappe
    function showTyping() {
        const container = document.getElementById('madisonMessages');
        if (!container) return;

        const div = document.createElement('div');
        div.id = 'typingIndicator';
        div.className = 'flex justify-start mb-4 items-center';
        div.innerHTML = `
            <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs mr-2">M</div>
            <div class="bg-gray-100 p-3 rounded-2xl rounded-bl-none flex space-x-1">
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
            </div>
        `;
        container.appendChild(div);
        container.scrollTop = container.scrollHeight;
    }

    function hideTyping() {
        const el = document.getElementById('typingIndicator');
        if (el) el.remove();
    }

    // =========================================
    // 4. LAZY LOADING IMAGES
    // =========================================
    function initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const lazyImages = document.querySelectorAll('img[data-src]');
            
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            });

            lazyImages.forEach(img => imageObserver.observe(img));
        }
    }

    // =========================================
    // 5. UTILITAIRES EXPOSÃƒÆ’Ã¢â‚¬Â°S
    // =========================================
    window.Multitech34 = {
        config: CONFIG,
        version: '5.0',
        
        // Fonction utilitaire pour tracking (ÃƒÆ’Ã‚Â  connecter ÃƒÆ’Ã‚Â  Google Analytics)
        trackEvent: function(category, action, label) {
            if (typeof gtag === 'function') {
                gtag('event', action, {
                    'event_category': category,
                    'event_label': label
                });
            }
            console.log(`ÃƒÂ°Ã…Â¸Ã¢â‚¬Å“Ã…Â  Event: ${category} / ${action} / ${label}`);
        }
    };

})();

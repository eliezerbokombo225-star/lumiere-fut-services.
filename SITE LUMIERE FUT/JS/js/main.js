/**
 * LA LUMIÈRE FUT SERVICES - Scripts d'interaction Premium
 * Script personnalisé pour l'interactivité globale du site vitrine
 */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    // ==========================================
    // 1. ANIMATION DE LA NAVBAR AU DÉFILEMENT
    // ==========================================
    const navbar = document.querySelector(".navbar-premium");
    
    if (navbar) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 50) {
                navbar.style.padding = "0.5rem 0";
                navbar.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.8)";
                navbar.style.backgroundColor = "rgba(5, 6, 8, 0.98)";
            } else {
                navbar.style.padding = "1rem 0";
                navbar.style.boxShadow = "none";
                navbar.style.backgroundColor = "rgba(13, 15, 18, 0.95)";
            }
        });
    }

    // ==========================================
    // 2. VALIDATION ET EFFETS DU FORMULAIRE DE CONTACT
    // ==========================================
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            // Vérification de la validité HTML5 via Bootstrap
            if (!contactForm.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
                
                // Effet de secousse (vibration) si le formulaire est invalide
                contactForm.classList.add("shake-animation");
                setTimeout(() => {
                    contactForm.classList.remove("shake-animation");
                }, 500);
            } else {
                // Si le formulaire est valide (Simulation d'envoi réussi)
                event.preventDefault(); // On bloque le rechargement pour la démo
                
                const submitBtn = contactForm.querySelector("button[type='submit']");
                const originalText = submitBtn.innerHTML;
                
                // Changement d'état visuel du bouton (Loading effect)
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Transmission en cours...`;
                
                setTimeout(() => {
                    // Message de succès moderne
                    submitBtn.classList.remove("btn-gold");
                    submitBtn.classList.add("btn-success");
                    submitBtn.innerHTML = `<i class="bi bi-check-circle-fill"></i> Message envoyé avec succès !`;
                    
                    // Réinitialisation du formulaire
                    contactForm.reset();
                    contactForm.classList.remove("was-validated");
                    
                    // Remise à l'état initial après 4 secondes
                    setTimeout(() => {
                        submitBtn.disabled = false;
                        submitBtn.classList.remove("btn-success");
                        submitBtn.classList.add("btn-gold");
                        submitBtn.innerHTML = originalText;
                    }, 400);
                }, 2000);
            }
            
            contactForm.classList.add("was-validated");
        }, false);
    }

    // ==========================================
    // 3. EFFET DE PARALLAXE SUR LES EN-TÊTES (HERO)
    // ==========================================
    const heroHeaders = document.querySelectorAll(".hero-header, .carousel-
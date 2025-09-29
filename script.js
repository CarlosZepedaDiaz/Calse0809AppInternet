// Variables globales
let currentSlide = 1;
const totalSlides = 23;

// Elementos del DOM
const slides = document.querySelectorAll('.slide');
const currentSlideElement = document.querySelector('.current-slide');
const totalSlidesElement = document.querySelector('.total-slides');
const progressFill = document.querySelector('.progress-fill');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializePresentation();
    setupKeyboardNavigation();
    setupTouchNavigation();
});

// Inicializar la presentación
function initializePresentation() {
    updateSlideDisplay();
    updateProgressBar();
    updateNavigationButtons();
    
    // Establecer el total de diapositivas
    totalSlidesElement.textContent = totalSlides;
    
    console.log('Presentación inicializada');
}

// Navegar a la siguiente diapositiva
function nextSlide() {
    if (currentSlide < totalSlides) {
        const currentSlideElement = document.querySelector(`[data-slide="${currentSlide}"]`);
        const nextSlideElement = document.querySelector(`[data-slide="${currentSlide + 1}"]`);
        
        // Animación de salida
        currentSlideElement.classList.remove('active');
        currentSlideElement.classList.add('prev');
        
        // Incrementar contador
        currentSlide++;
        
        // Animación de entrada
        setTimeout(() => {
            nextSlideElement.classList.add('active', 'entering-right');
            
            // Limpiar clases de animación después de la transición
            setTimeout(() => {
                nextSlideElement.classList.remove('entering-right');
                currentSlideElement.classList.remove('prev');
            }, 600);
        }, 100);
        
        updateSlideDisplay();
        updateProgressBar();
        updateNavigationButtons();
        
        // Efectos de sonido (opcional)
        playSlideSound();
    }
}

// Navegar a la diapositiva anterior
function previousSlide() {
    if (currentSlide > 1) {
        const currentSlideElement = document.querySelector(`[data-slide="${currentSlide}"]`);
        const prevSlideElement = document.querySelector(`[data-slide="${currentSlide - 1}"]`);
        
        // Animación de salida
        currentSlideElement.classList.remove('active');
        
        // Decrementar contador
        currentSlide--;
        
        // Animación de entrada
        setTimeout(() => {
            prevSlideElement.classList.add('active', 'entering-left');
            
            // Limpiar clases de animación después de la transición
            setTimeout(() => {
                prevSlideElement.classList.remove('entering-left');
            }, 600);
        }, 100);
        
        updateSlideDisplay();
        updateProgressBar();
        updateNavigationButtons();
        
        // Efectos de sonido (opcional)
        playSlideSound();
    }
}

// Ir a una diapositiva específica
function goToSlide(slideNumber) {
    if (slideNumber >= 1 && slideNumber <= totalSlides && slideNumber !== currentSlide) {
        const currentSlideElement = document.querySelector(`[data-slide="${currentSlide}"]`);
        const targetSlideElement = document.querySelector(`[data-slide="${slideNumber}"]`);
        
        // Determinar dirección de la animación
        const isForward = slideNumber > currentSlide;
        
        // Animación de salida
        currentSlideElement.classList.remove('active');
        
        // Actualizar contador
        currentSlide = slideNumber;
        
        // Animación de entrada
        setTimeout(() => {
            targetSlideElement.classList.add('active', isForward ? 'entering-right' : 'entering-left');
            
            // Limpiar clases de animación después de la transición
            setTimeout(() => {
                targetSlideElement.classList.remove('entering-right', 'entering-left');
            }, 600);
        }, 100);
        
        updateSlideDisplay();
        updateProgressBar();
        updateNavigationButtons();
    }
}

// Actualizar la visualización de la diapositiva actual
function updateSlideDisplay() {
    // Remover clase active de todas las diapositivas
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Actualizar contador
    currentSlideElement.textContent = currentSlide;
}

// Actualizar la barra de progreso
function updateProgressBar() {
    const progressPercentage = (currentSlide / totalSlides) * 100;
    progressFill.style.width = `${progressPercentage}%`;
}

// Actualizar botones de navegación
function updateNavigationButtons() {
    prevBtn.disabled = currentSlide === 1;
    nextBtn.disabled = currentSlide === totalSlides;
}

// Configurar navegación por teclado
function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(event) {
        switch(event.key) {
            case 'ArrowRight':
            case ' ': // Barra espaciadora
                event.preventDefault();
                nextSlide();
                break;
            case 'ArrowLeft':
                event.preventDefault();
                previousSlide();
                break;
            case 'Home':
                event.preventDefault();
                goToSlide(1);
                break;
            case 'End':
                event.preventDefault();
                goToSlide(totalSlides);
                break;
            case 'Escape':
                event.preventDefault();
                toggleFullscreen();
                break;
            default:
                // Navegación por números (1-9, 0 para slide 10)
                const slideNum = event.key === '0' ? 10 : parseInt(event.key);
                if (slideNum >= 1 && slideNum <= totalSlides) {
                    event.preventDefault();
                    goToSlide(slideNum);
                }
                break;
        }
    });
}

// Configurar navegación táctil (swipe)
function setupTouchNavigation() {
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    
    const presentationContainer = document.querySelector('.presentation-container');
    
    presentationContainer.addEventListener('touchstart', function(event) {
        startX = event.touches[0].clientX;
        startY = event.touches[0].clientY;
    }, { passive: true });
    
    presentationContainer.addEventListener('touchend', function(event) {
        endX = event.changedTouches[0].clientX;
        endY = event.changedTouches[0].clientY;
        
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const deltaX = endX - startX;
        const deltaY = endY - startY;
        const minSwipeDistance = 50;
        
        // Verificar que el swipe sea principalmente horizontal
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
            if (deltaX > 0) {
                // Swipe hacia la derecha - diapositiva anterior
                previousSlide();
            } else {
                // Swipe hacia la izquierda - siguiente diapositiva
                nextSlide();
            }
        }
    }
}

// Alternar pantalla completa
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log('Error al entrar en pantalla completa:', err);
        });
    } else {
        document.exitFullscreen().catch(err => {
            console.log('Error al salir de pantalla completa:', err);
        });
    }
}

// Efecto de sonido para las transiciones (opcional)
function playSlideSound() {
    // Crear un sonido sutil para las transiciones
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (error) {
        // Silenciosamente ignorar errores de audio
    }
}

// Funciones de utilidad para animaciones
function addSlideAnimation(element, animationType) {
    element.classList.add(animationType);
    
    // Remover la clase después de la animación
    setTimeout(() => {
        element.classList.remove(animationType);
    }, 600);
}

// Auto-play (opcional - descomentado si se desea)
/*
function startAutoPlay(interval = 5000) {
    setInterval(() => {
        if (currentSlide < totalSlides) {
            nextSlide();
        } else {
            goToSlide(1); // Volver al inicio
        }
    }, interval);
}
*/

// Funciones adicionales para mejorar la experiencia

// Precargar imágenes (si las hubiera)
function preloadImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        const imageLoader = new Image();
        imageLoader.src = img.src;
    });
}

// Detectar cambios de orientación en dispositivos móviles
window.addEventListener('orientationchange', function() {
    setTimeout(() => {
        updateSlideDisplay();
    }, 500);
});

// Manejar visibilidad de la página
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Pausar cualquier animación o auto-play cuando la página no es visible
        console.log('Presentación pausada');
    } else {
        // Reanudar cuando la página vuelve a ser visible
        console.log('Presentación reanudada');
    }
});

// Exportar funciones para uso global
window.nextSlide = nextSlide;
window.previousSlide = previousSlide;
window.goToSlide = goToSlide;
window.toggleFullscreen = toggleFullscreen;

// Mensaje de bienvenida en la consola
console.log('🚀 Presentación de Desarrollo Web con JavaScript cargada exitosamente!');
console.log('💡 Usa las flechas del teclado, números (1-7), o los botones para navegar');
console.log('🔧 Presiona ESC para alternar pantalla completa');
console.log('📱 En móviles, desliza horizontalmente para navegar');
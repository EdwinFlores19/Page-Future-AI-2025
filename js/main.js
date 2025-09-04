document.addEventListener('DOMContentLoaded', () => {
    // On-scroll animations
    const animatedElements = document.querySelectorAll('.fade-in-up');
    if (animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }

    // Theme switcher
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    if (themeToggle) {
        const applyTheme = (theme) => {
            body.classList.toggle('light-mode', theme === 'light');
            themeToggle.checked = theme === 'light';
        };

        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            applyTheme(savedTheme);
        } else {
            applyTheme('dark'); // Default theme
        }

        themeToggle.addEventListener('change', () => {
            const newTheme = themeToggle.checked ? 'light' : 'dark';
            applyTheme(newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // Prediction Generator
    const generateBtn = document.getElementById('generate-prediction-btn');
    const predictionsContainer = document.getElementById('new-predictions-container');

    if (generateBtn && predictionsContainer) {
        const subjects = ['IA Cuántica', 'Neuro-Interfaces', 'Modelos de Lenguaje Auto-replicantes', 'Sistemas Expertos Biológicos', 'IA de Enjambre', 'Computación Molecular', 'Redes Neuronales Orgánicas'];
        const actions = ['revolucionará', 'optimizará', 'desplazará', 'se integrará con', 'creará un nuevo paradigma en', 'redefinirá los límites de', 'automatizará por completo'];
        const fields = ['la computación global', 'la medicina personalizada', 'el transporte autónomo', 'la exploración espacial', 'la creatividad artística', 'la simulación climática', 'el descubrimiento de materiales'];

        const generateRandomPrediction = () => {
            const subject = subjects[Math.floor(Math.random() * subjects.length)];
            const action = actions[Math.floor(Math.random() * actions.length)];
            const field = fields[Math.floor(Math.random() * fields.length)];
            return `${subject} ${action} ${field}.`;
        };

        generateBtn.addEventListener('click', () => {
            const predictionText = generateRandomPrediction();

            const card = document.createElement('div');
            card.className = 'ai-card fade-in-up'; // Re-use existing classes

            const title = document.createElement('h3');
            title.style.color = 'var(--accent-tertiary)';
            title.style.fontSize = '1.8rem';
            title.style.marginBottom = '15px';
            title.textContent = 'Idea Generada';

            const paragraph = document.createElement('p');
            paragraph.textContent = predictionText;

            card.appendChild(title);
            card.appendChild(paragraph);

            predictionsContainer.prepend(card);

            // We need a slight delay for the class to be applied correctly for the transition
            setTimeout(() => {
                card.classList.add('is-visible');
            }, 10);
        });
    }
});

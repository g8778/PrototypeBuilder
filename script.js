// ===============================================
// Heritage Trail - Main Application JavaScript
// Handles map initialization, quiz logic, and scoring
// ===============================================

// Global Variables
let map;
let currentScore = 0;
let completedQuizzes = new Set();
let markers = {};

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeMap();
    loadMonuments();
    setupServiceWorker();
    loadProgress();
});

// ===============================================
// Map Initialization
// ===============================================
function initializeMap() {
    // Center the map on Madhya Pradesh
    map = L.map('map').setView([23.2599, 77.4126], 7);

    // Add OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
        minZoom: 6
    }).addTo(map);
}

// ===============================================
// Load Monument Data from GeoJSON
// ===============================================
function loadMonuments() {
    fetch('monuments.geojson')
        .then(response => response.json())
        .then(data => {
            L.geoJSON(data, {
                pointToLayer: function(feature, latlng) {
                    return createCustomMarker(feature, latlng);
                },
                onEachFeature: function(feature, layer) {
                    const quizId = feature.properties.quizId;
                    markers[quizId] = layer;
                    
                    layer.on('click', function() {
                        openQuiz(feature.properties);
                    });
                }
            }).addTo(map);
        })
        .catch(error => {
            console.error('Error loading monuments:', error);
            alert('Unable to load monument data. Please refresh the page.');
        });
}

// ===============================================
// Create Custom Marker Icon
// ===============================================
function createCustomMarker(feature, latlng) {
    const quizId = feature.properties.quizId;
    const isCompleted = completedQuizzes.has(quizId);
    
    // Create custom icon
    const iconHtml = isCompleted 
        ? '<div class="custom-marker marker-completed" style="width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; font-size: 18px;">✓</div>'
        : '<div class="custom-marker" style="width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; font-size: 18px;">🏛️</div>';
    
    const customIcon = L.divIcon({
        html: iconHtml,
        className: '',
        iconSize: [30, 30],
        iconAnchor: [15, 15]
    });
    
    return L.marker(latlng, { icon: customIcon });
}

// ===============================================
// Quiz Modal Functions
// ===============================================
function openQuiz(properties) {
    const quizId = properties.quizId;
    const quiz = quizData[quizId];
    
    if (!quiz) {
        alert('Quiz data not found for this monument.');
        return;
    }
    
    const isCompleted = completedQuizzes.has(quizId);
    
    // Load monument image
    const monumentImage = document.getElementById('monument-image');
    monumentImage.src = `monuments/${quizId}.jpg`;
    monumentImage.alt = properties.title;
    
    // Populate modal content
    document.getElementById('monument-title').textContent = properties.title;
    document.getElementById('monument-description').textContent = properties.description;
    document.getElementById('quiz-question').textContent = quiz.question;
    
    // Clear previous options and fact
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    const factDisplay = document.getElementById('fact-display');
    factDisplay.classList.remove('show');
    factDisplay.innerHTML = '';
    
    const returnBtn = document.getElementById('return-btn');
    returnBtn.classList.remove('show');
    
    // Create option buttons
    quiz.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.setAttribute('data-option', option);
        
        if (isCompleted) {
            // Show the completed state
            button.disabled = true;
            if (option === quiz.answer) {
                button.classList.add('correct');
            }
        } else {
            // Add click handler for new quiz
            button.addEventListener('click', function() {
                handleAnswerClick(option, quiz, quizId);
            });
        }
        
        optionsContainer.appendChild(button);
    });
    
    // If already completed, show fact and return button immediately
    if (isCompleted) {
        showFact(quiz.fact);
        returnBtn.classList.add('show');
    }
    
    // Show modal and dim map
    const modal = document.getElementById('quiz-modal');
    modal.classList.add('active');
    document.getElementById('map').classList.add('dimmed');
    
    // Setup return button
    returnBtn.onclick = closeQuiz;
}

// ===============================================
// Handle Answer Selection
// ===============================================
function handleAnswerClick(selectedOption, quiz, quizId) {
    const optionButtons = document.querySelectorAll('.option-btn');
    const isCorrect = selectedOption === quiz.answer;
    
    // Disable all buttons
    optionButtons.forEach(btn => {
        btn.disabled = true;
        const option = btn.getAttribute('data-option');
        
        if (option === selectedOption) {
            // Mark selected answer
            if (isCorrect) {
                btn.classList.add('correct');
            } else {
                btn.classList.add('incorrect');
            }
        }
        
        // Always highlight the correct answer
        if (option === quiz.answer) {
            btn.classList.add('correct');
        }
    });
    
    // Mark quiz as completed (one-time attempt, regardless of correctness)
    completedQuizzes.add(quizId);
    saveProgress();
    updateMarkerIcon(quizId);
    
    // Update score only if correct
    if (isCorrect) {
        updateScore(quiz.points);
    }
    
    // Show cultural fact
    showFact(quiz.fact);
    
    // Show return button
    const returnBtn = document.getElementById('return-btn');
    returnBtn.classList.add('show');
}

// ===============================================
// Score Management
// ===============================================
function updateScore(points) {
    currentScore += points;
    const scoreElement = document.getElementById('score-value');
    scoreElement.textContent = currentScore;
    
    // Animate score update
    scoreElement.style.transform = 'scale(1.3)';
    setTimeout(() => {
        scoreElement.style.transform = 'scale(1)';
    }, 300);
}

// ===============================================
// Display Cultural Fact
// ===============================================
function showFact(fact) {
    const factDisplay = document.getElementById('fact-display');
    factDisplay.innerHTML = '<strong>Did you know?</strong> ' + fact;
    factDisplay.classList.add('show');
}

// ===============================================
// Close Quiz Modal
// ===============================================
function closeQuiz() {
    const modal = document.getElementById('quiz-modal');
    modal.classList.remove('active');
    document.getElementById('map').classList.remove('dimmed');
}

// ===============================================
// Update Marker Icon After Completion
// ===============================================
function updateMarkerIcon(quizId) {
    const marker = markers[quizId];
    if (marker) {
        const iconHtml = '<div class="custom-marker marker-completed" style="width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; font-size: 18px;">✓</div>';
        const completedIcon = L.divIcon({
            html: iconHtml,
            className: '',
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });
        marker.setIcon(completedIcon);
    }
}

// ===============================================
// Local Storage - Save/Load Progress
// ===============================================
function saveProgress() {
    const progress = {
        score: currentScore,
        completed: Array.from(completedQuizzes)
    };
    localStorage.setItem('heritageTrailProgress', JSON.stringify(progress));
}

function loadProgress() {
    const saved = localStorage.getItem('heritageTrailProgress');
    if (saved) {
        const progress = JSON.parse(saved);
        currentScore = progress.score || 0;
        completedQuizzes = new Set(progress.completed || []);
        document.getElementById('score-value').textContent = currentScore;
    }
}

// ===============================================
// Service Worker Registration
// ===============================================
function setupServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('sw.js')
                .then(registration => {
                    console.log('ServiceWorker registered successfully:', registration.scope);
                })
                .catch(error => {
                    console.log('ServiceWorker registration failed:', error);
                });
        });
    }
}

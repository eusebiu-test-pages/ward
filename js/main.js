// Psychology Website JavaScript

// Blog articles data (loaded dynamically from JSON file)
let blogArticles = [];

// Load articles from the included JavaScript file
function loadBlogArticles() {
    try {
        // Check if the articles data is available from the included script
        if (window.blogArticlesData && Array.isArray(window.blogArticlesData)) {
            blogArticles = window.blogArticlesData;
            console.log('Loaded articles:', blogArticles);
            return blogArticles;
        } else {
            throw new Error('No articles data found');
        }
    } catch (error) {
        console.error('Error loading blog articles:', error);
        // Show instructions for copying articles
        blogArticles = [
            {
                "Id": "instructions",
                "Title": "Cum să încărcați articolele din BlogManager",
                "Content": "Pentru a afișa articolele reale din BlogManager:\n\n1. Deschideți aplicația BlogManager\n2. Faceți clic pe butonul 'Export pentru Site'\n3. Copiați fișierul generat 'articles-data.js' în folderul acestui site\n4. Reîmprospătați această pagină (F5)\n5. Articolele dvs. vor apărea!\n\nButonul de export creează un fișier JavaScript care conține toate articolele dvs. în formatul necesar pentru acest site.\n\nAsigurați-vă că ați creat câteva articole în aplicația BlogManager mai întâi.",
                "CreatedDate": new Date().toISOString(),
                "LastModified": new Date().toISOString()
            }
        ];
        return blogArticles;
    }
}

// DOM Elements
let currentPage = 'landing';

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    setupNavigation();
    showPage('landing');
    setupContactForm();
    setupAnimations();
    
    // Load blog articles on initialization
    loadBlogArticles();
});

// Navigation setup
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            showPage(pageId);
            
            // Update active nav item
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Page navigation
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.add('hidden');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.remove('hidden');
        currentPage = pageId;
        
        // Special handling for blog page
        if (pageId === 'blog') {
            renderBlogArticles();
        }
        
        // Add fade-in animation
        targetPage.classList.add('fade-in');
        setTimeout(() => {
            targetPage.classList.remove('fade-in');
        }, 600);
    }
}

// Render blog articles
function renderBlogArticles() {
    const blogGrid = document.querySelector('.blog-grid');
    if (!blogGrid) return;
    
    // Reload articles to get latest updates
    loadBlogArticles();
    
    // Clear the grid
    blogGrid.innerHTML = '';
    
    if (blogArticles.length === 0) {
        blogGrid.innerHTML = '<div style="text-align: center; padding: 3rem; color: #6c757d;"><div style="font-size: 2rem; margin-bottom: 1rem;">📝</div><p>Nu există articole disponibile încă. Creați câteva articole în aplicația BlogManager!</p></div>';
        return;
    }
    
    blogArticles.forEach(article => {
        const articleCard = createBlogCard(article);
        blogGrid.appendChild(articleCard);
    });
}

// Create blog card element
function createBlogCard(article) {
    const card = document.createElement('div');
    card.className = 'blog-card';
    
    // Format date
    const date = new Date(article.CreatedDate);
    const formattedDate = date.toLocaleDateString('ro-RO', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Create excerpt from content
    const content = article.Content.replace(/\r\n/g, ' ').trim();
    const excerpt = content.length > 200 ? content.substring(0, 200) + '...' : content;
    
    card.innerHTML = `
        <div class="blog-content">
            <h3>${article.Title}</h3>
            <div class="blog-meta">Publicat pe ${formattedDate}</div>
            <div class="blog-excerpt">${excerpt}</div>
            <a href="#" class="read-more" onclick="showFullArticle('${article.Id}')">Citește Mai Mult →</a>
        </div>
    `;
    
    return card;
}

// Show full article
function showFullArticle(articleId) {
    const article = blogArticles.find(a => a.Id === articleId);
    if (!article) return;
    
    // Create modal or new page view
    const modal = document.createElement('div');
    modal.className = 'article-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        z-index: 2000;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 20px;
    `;
    
    const content = article.Content.replace(/\r\n/g, '<br>');
    const date = new Date(article.CreatedDate).toLocaleDateString('ro-RO', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    modal.innerHTML = `
        <div style="background: white; padding: 3rem; border-radius: 15px; max-width: 800px; max-height: 90vh; overflow-y: auto; position: relative;">
            <button onclick="closeArticleModal()" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 2rem; cursor: pointer; color: #666;">&times;</button>
            <h2 style="color: #2c3e50; margin-bottom: 1rem;">${article.Title}</h2>
            <div style="color: #6c757d; margin-bottom: 2rem; font-size: 0.9rem;">Publicat pe ${date}</div>
            <div style="line-height: 1.8; color: #495057;">${content}</div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Close article modal
function closeArticleModal() {
    const modal = document.querySelector('.article-modal');
    if (modal) {
        modal.remove();
    }
}

// Contact form setup
function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handleContactForm();
    });
}

// Handle contact form submission
function handleContactForm() {
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Simulate form submission
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Se trimite...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        alert('Mulțumim pentru mesajul dumneavoastră! Psiholog Hreniuc Liviu-Ioan vă va răspunde în termen de 24 de ore.');
        document.getElementById('contact-form').reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Setup scroll animations
function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe cards and sections
    const animatedElements = document.querySelectorAll('.card, .section');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Smooth scrolling for internal links
function smoothScroll(target) {
    document.querySelector(target).scrollIntoView({
        behavior: 'smooth'
    });
}

// Refresh blog articles function
function refreshBlogArticles() {
    const button = event.target;
    const originalText = button.innerHTML;
    
    // Show loading state
    button.innerHTML = '⏳ Se reîncarcă...';
    button.disabled = true;
    
    try {
        // Note: User needs to refresh the page (F5) to get the latest articles-data.js file
        if (window.blogArticlesData) {
            renderBlogArticles();
            button.innerHTML = '✅ Reîncărcat!';
        } else {
            button.innerHTML = '🔄 Reîmprospătați Pagina (F5)';
        }
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 2000);
    } catch (error) {
        console.error('Error refreshing articles:', error);
        button.innerHTML = '❌ Eroare';
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 2000);
    }
}

// Initialize page on load
window.addEventListener('load', function() {
    // Add loading complete class
    document.body.classList.add('loaded');
});

// Default Blog Posts
const DEFAULT_POSTS = [
    {
        id: 1,
        title: "The Future of Minimalist Web Design",
        excerpt: "Exploring how whitespace, high-contrast typography, and purposeful motion are redefining the modern web experience.",
        content: "Minimalism in web design isn't about stripping away personality; it's about amplifying the core message. By reducing visual noise, we create interfaces that load faster, feel more intuitive, and direct attention where it matters most. In this article, we look at the core principles of modern minimalism: whitespace as a structural tool, contrast over color, and how subtle micro-animations make digital spaces feel alive.",
        category: "design",
        author: "Sarah Chen",
        date: "July 20, 2026",
        readTime: "4 min read",
        imageUrl: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><defs><linearGradient id='g1' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%236366f1;stop-opacity:1' /><stop offset='100%' style='stop-color:%23a855f7;stop-opacity:1' /></linearGradient></defs><rect width='100%' height='100%' fill='url(%23g1)'/><circle cx='400' cy='250' r='120' fill='%23ffffff' opacity='0.15'/></svg>"
    },
    {
        id: 2,
        title: "Understanding CSS Container Queries",
        excerpt: "Move beyond media queries. Learn how to style components based on the size of their parent containers rather than the viewport.",
        content: "For years, responsive web design relied exclusively on viewport media queries. Container queries revolutionize this by allowing elements to respond to the size of their parent container. This makes components truly modular. We dive deep into container-type settings, query declarations, and practical examples of layout components that adapt perfectly whether placed in a narrow sidebar or a wide hero block.",
        category: "technology",
        author: "Alex Rivera",
        date: "July 18, 2026",
        readTime: "6 min read",
        imageUrl: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><defs><linearGradient id='g2' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%2306b6d4;stop-opacity:1' /><stop offset='100%' style='stop-color:%233b82f6;stop-opacity:1' /></linearGradient></defs><rect width='100%' height='100%' fill='url(%23g2)'/><rect x='250' y='150' width='300' height='200' rx='20' fill='%23ffffff' opacity='0.15' transform='rotate(15 400 250)'/></svg>"
    },
    {
        id: 3,
        title: "Finding Balance: Digital Well-being in 2026",
        excerpt: "How intentional screen limits and mindful connection can reshape our relationship with technology and everyday habits.",
        content: "As our professional and personal lives become increasingly integrated with digital screens, maintaining healthy boundaries is essential. Digital well-being isn't about avoiding technology; it is about cultivating intentional habits. From setting up grayscale display hours to scheduling mindful pauses, here are five actionable strategies to reclaim your focus and nurture screen balance.",
        category: "lifestyle",
        author: "Elena Rostov",
        date: "July 15, 2026",
        readTime: "5 min read",
        imageUrl: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><defs><linearGradient id='g3' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%23f59e0b;stop-opacity:1' /><stop offset='100%' style='stop-color:%23ef4444;stop-opacity:1' /></linearGradient></defs><rect width='100%' height='100%' fill='url(%23g3)'/><polygon points='400,100 550,380 250,380' fill='%23ffffff' opacity='0.15'/></svg>"
    }
];

// State Management
let posts = [];
let currentCategory = "all";
let searchQuery = "";

// DOM Elements
const postGrid = document.getElementById("post-grid");
const categoryTabs = document.getElementById("category-tabs");

// Escaping function for security (prevent HTML Injection/XSS)
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

// Get posts from LocalStorage or fallback to defaults
function initializePosts() {
    const storedPosts = localStorage.getItem("chronicle_posts");
    if (storedPosts) {
        try {
            posts = JSON.parse(storedPosts);
        } catch (e) {
            console.error("Error parsing stored posts", e);
            posts = [...DEFAULT_POSTS];
        }
    } else {
        posts = [...DEFAULT_POSTS];
        localStorage.setItem("chronicle_posts", JSON.stringify(posts));
    }
}

// Render dynamic post cards
function renderPosts(filteredPosts) {
    postGrid.innerHTML = "";
    
    if (filteredPosts.length === 0) {
        postGrid.innerHTML = `
            <div class="empty-state">
                <h3>No stories found</h3>
                <p>Try searching for a different keyword or category.</p>
            </div>
        `;
        return;
    }
    
    filteredPosts.forEach(post => {
        const card = document.createElement("article");
        card.className = "post-card";
        
        card.innerHTML = `
            <div class="post-image-wrapper">
                <img src="${escapeHTML(post.imageUrl)}" alt="${escapeHTML(post.title)}" class="post-image" loading="lazy">
                <span class="post-category">${escapeHTML(post.category)}</span>
            </div>
            <div class="post-content">
                <div class="post-meta">
                    <span>${escapeHTML(post.date)}</span>
                </div>
                <h3 class="post-title">${escapeHTML(post.title)}</h3>
                <p class="post-excerpt">${escapeHTML(post.excerpt)}</p>
                <div class="post-footer">
                    <span class="post-author">By ${escapeHTML(post.author)}</span>
                    <span class="post-read-time">${escapeHTML(post.readTime)}</span>
                </div>
            </div>
        `;
        postGrid.appendChild(card);
    });
}

// Filter posts by category and search query
function filterPosts() {
    let filtered = posts;
    
    // Category check
    if (currentCategory !== "all") {
        filtered = filtered.filter(post => post.category.toLowerCase() === currentCategory.toLowerCase());
    }
    
    // Search query check
    if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase().trim();
        filtered = filtered.filter(post => 
            post.title.toLowerCase().includes(query) || 
            post.excerpt.toLowerCase().includes(query) ||
            post.author.toLowerCase().includes(query)
        );
    }
    
    renderPosts(filtered);
}

// Setup Event Listeners for tabs
function setupTabs() {
    if (!categoryTabs) return;
    
    categoryTabs.addEventListener("click", (e) => {
        const tabButton = e.target.closest(".tab");
        if (!tabButton) return;
        
        // Remove active class from all tabs
        categoryTabs.querySelectorAll(".tab").forEach(tab => tab.classList.remove("active"));
        
        // Add active class to clicked tab
        tabButton.classList.add("active");
        
        currentCategory = tabButton.dataset.category;
        filterPosts();
    });
}

// Setup Search listener
function setupSearch() {
    const searchInput = document.getElementById("search-input");
    if (!searchInput) return;
    
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        filterPosts();
    });
}

// Setup Theme Toggling
function setupTheme() {
    const themeToggle = document.getElementById("theme-toggle");
    if (!themeToggle) return;
    
    const storedTheme = localStorage.getItem("chronicle_theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (storedTheme === "dark" || (!storedTheme && systemPrefersDark)) {
        document.documentElement.setAttribute("data-theme", "dark");
    } else {
        document.documentElement.setAttribute("data-theme", "light");
    }
    
    themeToggle.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("chronicle_theme", newTheme);
    });
}

// App Initialization
document.addEventListener("DOMContentLoaded", () => {
    initializePosts();
    filterPosts();
    setupTabs();
    setupSearch();
    setupTheme();
});

// Blog-specific JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const postCards = document.querySelectorAll('.post-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            postCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    // Add animation
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // Load more functionality
    const loadMoreBtn = document.querySelector('.load-more-btn');
    let currentPage = 1;
    const postsPerPage = 6;
    
    loadMoreBtn.addEventListener('click', () => {
        // Simulate loading more posts
        loadMoreBtn.textContent = 'Loading...';
        loadMoreBtn.disabled = true;
        
        setTimeout(() => {
            // In a real application, this would fetch more posts from an API
            currentPage++;
            
            // For demo, we'll just show a message after a few clicks
            if (currentPage > 3) {
                loadMoreBtn.textContent = 'No more posts';
                loadMoreBtn.disabled = true;
                return;
            }
            
            loadMoreBtn.textContent = 'Load More Posts';
            loadMoreBtn.disabled = false;
            
            // Show success message
            showNotification('More posts loaded successfully!');
        }, 1500);
    });
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = newsletterForm.querySelector('input[type="email"]').value;
        const submitButton = newsletterForm.querySelector('button[type="submit"]');
        
        if (!email) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate subscription
        submitButton.textContent = 'Subscribing...';
        submitButton.disabled = true;
        
        setTimeout(() => {
            showNotification('Thank you for subscribing! Welcome to the newsletter.', 'success');
            newsletterForm.reset();
            submitButton.textContent = 'Subscribe';
            submitButton.disabled = false;
        }, 2000);
    });
    
    // Search functionality (if we add a search box later)
    function searchPosts(query) {
        const posts = document.querySelectorAll('.post-card');
        
        posts.forEach(post => {
            const title = post.querySelector('h3').textContent.toLowerCase();
            const content = post.querySelector('p').textContent.toLowerCase();
            const tags = Array.from(post.querySelectorAll('.tag')).map(tag => tag.textContent.toLowerCase());
            
            const searchContent = [title, content, ...tags].join(' ');
            
            if (searchContent.includes(query.toLowerCase()) || query === '') {
                post.style.display = 'block';
            } else {
                post.style.display = 'none';
            }
        });
    }
    
    // Reading time calculation
    function calculateReadingTime(text) {
        const wordsPerMinute = 200;
        const words = text.trim().split(/\s+/).length;
        const time = Math.ceil(words / wordsPerMinute);
        return time;
    }
    
    // Social sharing functionality
    function sharePost(url, title) {
        const shareData = {
            title: title,
            url: url
        };
        
        if (navigator.share) {
            navigator.share(shareData);
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(url).then(() => {
                showNotification('Link copied to clipboard!');
            });
        }
    }
    
    // Post view tracking (analytics)
    function trackPostView(postId) {
        // In a real application, this would send analytics data
        console.log(`Post viewed: ${postId}`);
    }
    
    // Add view tracking to post cards
    postCards.forEach((card, index) => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    trackPostView(`post-${index + 1}`);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(card);
    });
    
    // Notification system
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 1rem;
            animation: slideInRight 0.3s ease;
            max-width: 400px;
        `;
        
        document.body.appendChild(notification);
        
        // Close button functionality
        const closeButton = notification.querySelector('.notification-close');
        closeButton.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 0;
            margin-left: auto;
        `;
        
        closeButton.addEventListener('click', () => {
            notification.remove();
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        .post-card.filtered-out {
            opacity: 0;
            transform: scale(0.8);
            transition: all 0.3s ease;
        }
        
        .post-card.filtered-in {
            opacity: 1;
            transform: scale(1);
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
    
    // Lazy loading for post images (if we add real images later)
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // Initialize lazy loading
    lazyLoadImages();
    
    // Back to top functionality (inherited from main script)
    // Smooth scroll for anchor links within blog posts
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Blog-specific console message
    console.log(`
📝 Blog Page Loaded Successfully!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Features:
🔍 Post filtering by category
📰 Newsletter subscription
📱 Responsive grid layout
⚡ Lazy loading ready
📊 View tracking
🔗 Social sharing ready
🎨 Smooth animations

Ready for content management integration!
    `);
});

// Export functions for potential use in other scripts
window.blogFunctions = {
    searchPosts: searchPosts,
    showNotification: showNotification,
    sharePost: sharePost,
    trackPostView: trackPostView
};

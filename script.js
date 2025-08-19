// Profile Photo Handling
const profilePhoto = document.getElementById('profile-photo');
if (profilePhoto) {
  profilePhoto.addEventListener('error', function() {
    // If photo fails to load, show fallback
    this.style.display = 'none';
    const photoOverlay = this.nextElementSibling;
    if (photoOverlay) {
      photoOverlay.style.display = 'block';
    }
  });
  
  // Add loading animation
  profilePhoto.addEventListener('load', function() {
    this.style.opacity = '0';
    this.style.transform = 'scale(0.8)';
    setTimeout(() => {
      this.style.transition = 'all 0.5s ease';
      this.style.opacity = '1';
      this.style.transform = 'scale(1)';
    }, 100);
  });
}

// Theme toggle removed

// Smooth scroll for nav links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Scroll Progress Bar
const scrollProgress = document.querySelector('.scroll-progress');
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / scrollHeight) * 100;
  scrollProgress.style.width = scrollPercent + '%';
});

// Project Modal Functionality
const projectModal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');
const modalContent = document.querySelector('.modal-content');

// Project data
const projectDetails = {
  'portfolio-website': {
    title: 'Portfolio Website',
    description: 'A modern, responsive portfolio website built with HTML, CSS, and JavaScript. Features include smooth animations and an interactive project showcase.',
    image: '🌐',
    features: [
      'Responsive design for all devices',
      'Smooth scroll animations',
      'Interactive project cards',
      'Contact form integration',
      'Modern CSS with custom properties'
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'CSS Grid', 'Flexbox'],
    links: [
      { text: 'View Live', url: '#' },
      { text: 'Source Code', url: '#' }
    ]
  },
  'e-commerce-platform': {
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce platform with user authentication, product management, shopping cart, and payment integration.',
    image: '🛒',
    features: [
      'User registration and authentication',
      'Product catalog with search',
      'Shopping cart functionality',
      'Secure payment processing',
      'Order management system',
      'Admin dashboard'
    ],
    technologies: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'Stripe API'],
    links: [
      { text: 'View Live', url: '#' },
      { text: 'Source Code', url: '#' }
    ]
  },
  'task-management-app': {
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, team collaboration, and progress tracking.',
    image: '📋',
    features: [
      'Real-time task updates',
      'Team collaboration tools',
      'Progress tracking and analytics',
      'File sharing and attachments',
      'Mobile responsive design',
      'Push notifications'
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Express'],
    links: [
      { text: 'View Live', url: '#' },
      { text: 'Source Code', url: '#' }
    ]
  },
  'data-visualization-dashboard': {
    title: 'Data Visualization Dashboard',
    description: 'An interactive dashboard for visualizing complex data sets with charts, graphs, and real-time data updates.',
    image: '📊',
    features: [
      'Interactive charts and graphs',
      'Real-time data updates',
      'Customizable dashboards',
      'Data filtering and sorting',
      'Export functionality',
      'Responsive design'
    ],
    technologies: ['Python', 'D3.js', 'Flask', 'Pandas', 'Chart.js'],
    links: [
      { text: 'View Live', url: '#' },
      { text: 'Source Code', url: '#' }
    ]
  },
  'mobile-fitness-app': {
    title: 'Mobile Fitness App',
    description: 'A comprehensive fitness tracking application with workout plans, progress monitoring, and social features.',
    image: '💪',
    features: [
      'Personalized workout plans',
      'Progress tracking and analytics',
      'Social features and challenges',
      'Nutrition tracking',
      'GPS workout mapping',
      'Offline functionality'
    ],
    technologies: ['React Native', 'Firebase', 'Redux', 'Native Base', 'Expo'],
    links: [
      { text: 'View Live', url: '#' },
      { text: 'Source Code', url: '#' }
    ]
  },
  'ai-chatbot': {
    title: 'AI Chatbot',
    description: 'An intelligent chatbot powered by machine learning for customer support and automated responses.',
    image: '🤖',
    features: [
      'Natural language processing',
      'Context-aware conversations',
      'Multi-language support',
      'Integration with CRM systems',
      'Analytics and reporting',
      'Customizable responses'
    ],
    technologies: ['Python', 'TensorFlow', 'NLTK', 'Flask', 'PostgreSQL'],
    links: [
      { text: 'View Live', url: '#' },
      { text: 'Source Code', url: '#' }
    ]
  },
  // Graphic Design Projects
  'logo-design': {
    title: 'यस्तै रैछ LIFE - Cover Art',
    description: '"यस्तै रैछ LIFE" is a powerful track where I have expresses my struggles, pain, and the countless setbacks i had endured. Through raw emotion and heartfelt lyrics, i have captures the journey of falling, rising, and relentlessly moving forward — a true reflection of resilience and real life.',
    image: './image/may 4 final.jpg',
    video: './video/FINAL LYRIC VIDEO.mp4',
    features: [
      'Conceptual digital artwork design',
      'Typography and motion graphics integration',
      'YouTube featured content',
      'Cultural text integration (Nepali)',
      'Modern digital art techniques',
      'Social media optimized design'
    ],
    technologies: ['Adobe Photoshop','CapCut'],
    links: [
      { text: 'View on YouTube', url: 'https://youtu.be/pAwNgOXVKmc?si=RQmWJm7ydA17JMT5' },
      { text: 'Contact for Similar Work', url: 'mailto:rikenmaharjan4@gmail.com' }
    ]
  },
  'brand-identity': {
    title: 'अपरिचित',
    description: 'अपरिचित — the beginning of a new chapter. This EP is not just music — it’s my story, my pain, my dreams stitched together.',
    image: './image/final.jpg',
    albumTracklist: [
      '1. 3BAJE RATI',
      '2. Hola Hola',
      '3. Dadha(feat.Linu_cha)',
      '4. Dhuwa',
      '5. Baghmandu(feat.Dracula X)',
      
    ],
    features: [
      'Album Cover Art',
      'Conceptual digital artwork design',
      'Typography and motion graphics integration',
      'YouTube featured content',
      'Cultural text integration (Nepali)',
      'Modern digital art techniques',
      'Social media optimized design'
    ],
    technologies: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma', 'CorelDRAW'],
    links: [
      { text: 'View Portfolio', url: '#' },
      { text: 'Contact for Quote', url: 'mailto:rikenmaharjan4@gmail.com' }
    ]
  },
  'social-media': {
    title: 'Social Media Campaign Graphics',
    description: 'Complete social media graphics package for a restaurant chain, including posts, stories, banners, and promotional materials. Designed to increase engagement and brand visibility across multiple platforms.',
    image: '📱',
    features: [
      'Platform-specific dimensions',
      'Engaging visual content',
      'Brand consistency across platforms',
      'Trending design elements',
      'Call-to-action integration',
      'Analytics tracking optimization'
    ],
    technologies: ['Adobe Photoshop', 'Canva Pro', 'Figma', 'Adobe Spark'],
    links: [
      { text: 'View Portfolio', url: '#' },
      { text: 'Contact for Quote', url: 'mailto:rikenmaharjan4@gmail.com' }
    ]
  },
  'ui-design': {
    title: 'E-commerce App UI Design',
    description: 'Complete user interface design for a mobile e-commerce application, including wireframes, interactive prototypes, and design system. Focuses on user experience and modern design principles.',
    image: '💻',
    features: [
      'User-centered design approach',
      'Wireframing and prototyping',
      'Interactive mockups',
      'Design system creation',
      'User testing and feedback',
      'Responsive design principles'
    ],
    technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Principle'],
    links: [
      { text: 'View Portfolio', url: '#' },
      { text: 'Contact for Quote', url: 'mailto:rikenmaharjan4@gmail.com' }
    ]
  },
  'print-design': {
    title: 'Corporate Brochure Design',
    description: 'Professional corporate brochure design with custom illustrations and modern typography for a consulting firm. Includes print-ready files and multiple format variations.',
    image: '📄',
    features: [
      'Print-ready file preparation',
      'CMYK color optimization',
      'Multiple format variations',
      'Professional typography',
      'Brand consistency',
      'Quality assurance'
    ],
    technologies: ['Adobe InDesign', 'Adobe Illustrator', 'Adobe Photoshop', 'QuarkXPress'],
    links: [
      { text: 'View Portfolio', url: '#' },
      { text: 'Contact for Quote', url: 'mailto:rikenmaharjan4@gmail.com' }
    ]
  },
  'illustration': {
    title: 'Digital Art Collection',
    description: 'Series of digital illustrations exploring themes of technology, nature, and human connection. Each piece is created with attention to detail and modern digital art techniques.',
    image: '✏️',
    features: [
      'Custom illustration styles',
      'Vector and raster formats',
      'Multiple art styles',
      'Commercial licensing',
      'High-resolution output',
      'Quick turnaround times'
    ],
    technologies: ['Adobe Illustrator', 'Procreate', 'Adobe Photoshop', 'Affinity Designer'],
    links: [
      { text: 'View Portfolio', url: '#' },
      { text: 'Contact for Quote', url: 'mailto:rikenmaharjan4@gmail.com' }
    ]
  },
  'packaging': {
    title: 'Packaging Design',
    description: 'Product packaging and label designs that stand out on shelves and create memorable brand experiences for consumers.',
    image: '📦',
    features: [
      'Shelf-appealing designs',
      'Structural packaging solutions',
      'Brand storytelling',
      'Regulatory compliance',
      'Multiple size variations',
      'Print production ready'
    ],
    technologies: ['Adobe Illustrator', 'Adobe Dimension', 'SolidWorks', 'ArtiosCAD'],
    links: [
      { text: 'View Portfolio', url: '#' },
      { text: 'Contact for Quote', url: 'mailto:rikenmaharjan4@gmail.com' }
    ]
  }
};

// Open project modal
function openProjectModal(projectId) {
  const project = projectDetails[projectId];
  
  if (project) {
    modalTitle.textContent = project.title;
    
    let modalHTML = '';
    
    // Check if project has a video
    if (project.video && (project.video.includes('.mp4') || project.video.includes('.webm') || project.video.includes('.mov'))) {
      // It's a video file - show video player
      modalHTML += `
        <video controls style="width: 100%; max-width: 100%; height: auto; border-radius: 15px; margin: 1rem 0; box-shadow: 0 8px 25px rgba(0,0,0,0.15);">
          <source src="${project.video}" type="video/mp4">
          Your browser does not support the video tag.
        </video>
      `;
    }
    // Check if image is a file path or emoji
    else if (project.image && (project.image.includes('.jpg') || project.image.includes('.png') || project.image.includes('.jpeg'))) {
      // It's an image file - show at full size
      modalHTML += `<img src="${project.image}" alt="${project.title}" style="width: 100%; max-width: 100%; height: auto; border-radius: 15px; margin: 1rem 0; box-shadow: 0 8px 25px rgba(0,0,0,0.15);">`;
    } else if (project.image) {
      // It's an emoji
      modalHTML += `<div class="project-image">${project.image}</div>`;
    }
    
    modalHTML += `<p>${project.description}</p>`;
    
    if (project.albumTracklist) {
      modalHTML += `
        <h4>Album Tracklist</h4>
        <ul>
          ${project.albumTracklist.map(track => `<li>${track}</li>`).join('')}
        </ul>
      `;
    }

    if (project.features) {
      modalHTML += `
        <h4>Key Features</h4>
        <ul>
          ${project.features.map(feature => `<li>${feature}</li>`).join('')}
        </ul>
      `;
    }
    
    if (project.technologies) {
      modalHTML += `
        <h4>Technologies Used</h4>
        <ul>
          ${project.technologies.map(tech => `<li>${tech}</li>`).join('')}
        </ul>
      `;
    }
    
    modalHTML += `
      <div class="project-links">
        ${project.links.map(link => `<a href="${link.url}" target="_blank">${link.text}</a>`).join('')}
      </div>
    `;
    
    modalBody.innerHTML = modalHTML;
    
    projectModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Add entrance animation
    modalContent.style.animation = 'none';
    modalContent.offsetHeight; // Trigger reflow
    modalContent.style.animation = 'fadeInUp 0.3s ease-out';
  }
}

// Close modal
modalClose.addEventListener('click', closeModal);
projectModal.addEventListener('click', (e) => {
  if (e.target === projectModal) {
    closeModal();
  }
});

function closeModal() {
  projectModal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && projectModal.style.display === 'block') {
    closeModal();
  }
});

// Enhanced scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('loaded');
    }
  });
}, observerOptions);

// Observe elements for loading animation
document.querySelectorAll('.card, .skills-grid div, .cert-grid div, .timeline-item').forEach(el => {
  el.classList.add('loading');
  observer.observe(el);
});

// Add click event listeners to project cards
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', function() {
    const projectId = this.getAttribute('data-project');
    openProjectModal(projectId);
  });
});

// Enhanced Design Card Interactions
document.querySelectorAll('.design-card').forEach((card, index) => {
  // Add staggered animation delay
  card.style.animationDelay = `${index * 0.1}s`;
  
  // Enhanced click feedback
  card.addEventListener('click', function(e) {
    // Add click animation
    this.style.transform = 'scale(0.98)';
    setTimeout(() => {
      this.style.transform = '';
    }, 150);
    
    // Add ripple effect
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(229, 229, 221, 0.3)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s linear';
    ripple.style.left = (e.clientX - this.offsetLeft) + 'px';
    ripple.style.top = (e.clientY - this.offsetTop) + 'px';
    ripple.style.width = ripple.style.height = '20px';
    ripple.style.zIndex = '10';
    
    this.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
    
    // Open modal
    const projectId = this.getAttribute('data-project');
    openProjectModal(projectId);
  });
  
  // Enhanced hover effects
  card.addEventListener('mouseenter', function() {
    this.style.zIndex = '10';
    this.style.animation = 'none';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.zIndex = '1';
    this.style.animation = `cardFloat 6s ease-in-out infinite ${index * 0.1}s`;
  });
});

// Add ripple animation CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(rippleStyle);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero');
  if (hero) {
    const rate = scrolled * -0.5;
    hero.style.transform = `translateY(${rate}px)`;
  }
});

// Smooth reveal animation for sections
const revealSections = document.querySelectorAll('.section');
const revealSection = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
};

const sectionObserver = new IntersectionObserver(revealSection, {
  threshold: 0.15
});

revealSections.forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(50px)';
  section.style.transition = 'all 0.8s ease-out';
  sectionObserver.observe(section);
});

// Enhanced button hover effects
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-3px) scale(1.05)';
  });
  
  btn.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

// Initialize AOS with custom settings
if (typeof AOS !== 'undefined') {
  AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-out-cubic'
  });
}

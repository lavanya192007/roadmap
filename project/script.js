// DOM Elements
const categoryCards = document.querySelectorAll('.category-card');
const roadmapSections = document.querySelectorAll('.roadmap');
const filterBtns = document.querySelectorAll('.filter-btn');
const courseCards = document.querySelectorAll('.course-card');
const skillBtns = document.querySelectorAll('.skill-btn');
const tabBtns = document.querySelectorAll('.tab-btn');
const courseTypeCards = document.querySelectorAll('.course-type');

// Course Data
const coursesData = {
    software: [
        { title: 'C Programming', badge: 'Beginner', icon: 'fa-code', time: '40 hours', rating: '4.8/5', desc: 'Learn fundamentals of programming, loops, arrays, pointers, and memory management.' },
        { title: 'C++ & OOP', badge: 'Intermediate', icon: 'fa-cube', time: '50 hours', rating: '4.7/5', desc: 'Understand OOP concepts, classes, objects, inheritance, STL, and advanced data structures.' },
        { title: 'Java Fundamentals', badge: 'Intermediate', icon: 'fa-coffee', time: '45 hours', rating: '4.9/5', desc: 'Master object-oriented programming and build real-world applications with Java.' },
        { title: 'Python Basics', badge: 'Beginner', icon: 'fa-snake', time: '35 hours', rating: '4.8/5', desc: 'Learn Python fundamentals, data structures, and start your AI/ML journey.' },
        { title: 'Web Development 101', badge: 'Beginner', icon: 'fa-globe', time: '48 hours', rating: '4.9/5', desc: 'HTML, CSS, JavaScript fundamentals to build responsive modern websites.' },
        { title: 'React & Modern JS', badge: 'Advanced', icon: 'fa-react', time: '50 hours', rating: '4.7/5', desc: 'Build dynamic single-page applications with React and advanced JavaScript concepts.' },
        { title: 'Backend with Node.js', badge: 'Advanced', icon: 'fa-server', time: '55 hours', rating: '4.8/5', desc: 'Create scalable backend applications and RESTful APIs using Node.js and Express.' },
        { title: 'Databases & SQL', badge: 'Intermediate', icon: 'fa-database', time: '40 hours', rating: '4.7/5', desc: 'Master SQL, database design, and work with MySQL and MongoDB for web applications.' },
        { title: 'Mobile App Development', badge: 'Advanced', icon: 'fa-mobile-alt', time: '60 hours', rating: '4.8/5', desc: 'Build native and cross-platform mobile applications with modern frameworks.' },
        { title: 'DevOps & CI/CD', badge: 'Advanced', icon: 'fa-cogs', time: '45 hours', rating: '4.7/5', desc: 'Learn Docker, Kubernetes, and continuous integration/deployment practices.' },
        { title: 'Git & Version Control', badge: 'Beginner', icon: 'fa-code-branch', time: '20 hours', rating: '4.9/5', desc: 'Master Git, GitHub, and collaborative development workflows.' },
        { title: 'Cybersecurity Basics', badge: 'Intermediate', icon: 'fa-shield-alt', time: '50 hours', rating: '4.8/5', desc: 'Learn security principles, encryption, and protect against common vulnerabilities.' }
    ],
    hardware: [
        { title: 'Electronics Fundamentals', badge: 'Beginner', icon: 'fa-bolt', time: '30 hours', rating: '4.7/5', desc: 'Learn basic circuits, resistors, capacitors, and electronic components.' },
        { title: 'Arduino Programming', badge: 'Beginner', icon: 'fa-microchip', time: '35 hours', rating: '4.8/5', desc: 'Program microcontrollers and create embedded systems with Arduino.' },
        { title: 'IoT Applications', badge: 'Intermediate', icon: 'fa-wifi', time: '40 hours', rating: '4.7/5', desc: 'Build Internet of Things solutions connecting devices and sensors.' },
        { title: 'PCB Design', badge: 'Intermediate', icon: 'fa-layer-group', time: '50 hours', rating: '4.6/5', desc: 'Design professional PCBs using industry-standard tools like KiCAD.' },
        { title: 'Embedded Systems', badge: 'Advanced', icon: 'fa-chip', time: '60 hours', rating: '4.8/5', desc: 'Deep dive into embedded systems programming and real-time applications.' },
        { title: 'Robotics Basics', badge: 'Intermediate', icon: 'fa-robot', time: '45 hours', rating: '4.7/5', desc: 'Learn robotics principles and build autonomous robots.' },
        { title: 'FPGA Programming', badge: 'Advanced', icon: 'fa-sitemap', time: '55 hours', rating: '4.7/5', desc: 'Program FPGAs using VHDL and Verilog for high-performance computing.' },
        { title: 'Signal Processing', badge: 'Advanced', icon: 'fa-wave-square', time: '50 hours', rating: '4.6/5', desc: 'Digital and analog signal processing techniques for hardware applications.' }
    ],
    law: [
        { title: 'Constitutional Law Basics', badge: 'Beginner', icon: 'fa-gavel', time: '40 hours', rating: '4.8/5', desc: 'Understand the Constitution, fundamental rights, and governance principles.' },
        { title: 'Criminal Law', badge: 'Intermediate', icon: 'fa-scale-balanced', time: '45 hours', rating: '4.7/5', desc: 'Study criminal offenses, punishments, and criminal procedure.' },
        { title: 'Civil Law & Contracts', badge: 'Intermediate', icon: 'fa-file-contract', time: '40 hours', rating: '4.8/5', desc: 'Learn contract law, property rights, and civil procedures.' },
        { title: 'Corporate Law', badge: 'Advanced', icon: 'fa-building', time: '50 hours', rating: '4.7/5', desc: 'Corporate governance, company law, and business regulations.' },
        { title: 'Intellectual Property Rights', badge: 'Intermediate', icon: 'fa-lightbulb', time: '35 hours', rating: '4.8/5', desc: 'Patents, trademarks, copyrights, and intellectual property protection.' },
        { title: 'Family Law', badge: 'Intermediate', icon: 'fa-home', time: '38 hours', rating: '4.7/5', desc: 'Marriage, divorce, inheritance, and family legal matters.' },
        { title: 'Environmental Law', badge: 'Intermediate', icon: 'fa-leaf', time: '42 hours', rating: '4.6/5', desc: 'Environmental regulations, conservation laws, and sustainability.' },
        { title: 'Labour Law', badge: 'Intermediate', icon: 'fa-hard-hat', time: '40 hours', rating: '4.8/5', desc: 'Employment rights, workplace regulations, and labor standards.' },
        { title: 'International Law', badge: 'Advanced', icon: 'fa-globe', time: '50 hours', rating: '4.7/5', desc: 'Treaties, international relations, and cross-border legal issues.' },
        { title: 'Cyber Law', badge: 'Intermediate', icon: 'fa-shield-alt', time: '36 hours', rating: '4.8/5', desc: 'Digital rights, data protection, and online legal issues.' }
    ],
    gk: [
        { title: 'World History', badge: 'Beginner', icon: 'fa-book-history', time: '50 hours', rating: '4.8/5', desc: 'Comprehensive world history from ancient to modern times.' },
        { title: 'Indian Geography', badge: 'Beginner', icon: 'fa-map', time: '35 hours', rating: '4.7/5', desc: 'Study Indian states, capitals, climate, and geographical features.' },
        { title: 'World Geography', badge: 'Beginner', icon: 'fa-globe', time: '45 hours', rating: '4.8/5', desc: 'Continents, countries, capitals, and global geographical knowledge.' },
        { title: 'Current Affairs 2024', badge: 'Intermediate', icon: 'fa-newspaper', time: '40 hours', rating: '4.9/5', desc: 'Latest national and international news and current events.' },
        { title: 'Indian Polity', badge: 'Beginner', icon: 'fa-landmark', time: '40 hours', rating: '4.8/5', desc: 'Indian Constitution, government structure, and political system.' },
        { title: 'World Politics', badge: 'Intermediate', icon: 'fa-handshake', time: '45 hours', rating: '4.7/5', desc: 'International relations, diplomacy, and global politics.' },
        { title: 'Ancient Indian History', badge: 'Intermediate', icon: 'fa-scroll', time: '50 hours', rating: '4.8/5', desc: 'Mauryan, Mughal, and ancient kingdoms of India.' },
        { title: 'Sports & Olympics', badge: 'Beginner', icon: 'fa-medal', time: '25 hours', rating: '4.6/5', desc: 'International sports, Olympic games, and sports records.' },
        { title: 'Science & Discovery', badge: 'Beginner', icon: 'fa-flask', time: '40 hours', rating: '4.8/5', desc: 'Great scientific discoveries and contributions of famous scientists.' },
        { title: 'World Culture & Heritage', badge: 'Intermediate', icon: 'fa-landmark', time: '35 hours', rating: '4.7/5', desc: 'UNESCO heritage sites, cultural practices, and world monuments.' },
        { title: 'Space & Astronomy', badge: 'Beginner', icon: 'fa-star', time: '30 hours', rating: '4.8/5', desc: 'Solar system, stars, planets, and space exploration.' },
        { title: 'Economics 101', badge: 'Intermediate', icon: 'fa-chart-line', time: '42 hours', rating: '4.7/5', desc: 'Basic economics, market systems, and economic principles.' },
        { title: 'Indian National Symbols', badge: 'Beginner', icon: 'fa-flag-india', time: '15 hours', rating: '4.9/5', desc: 'National anthem, emblem, flag, and symbols of India.' },
        { title: 'Awards & Recognition', badge: 'Beginner', icon: 'fa-trophy', time: '20 hours', rating: '4.8/5', desc: 'Nobel Prize, Bharat Ratna, and major international awards.' },
        { title: 'World Organizations', badge: 'Intermediate', icon: 'fa-building', time: '35 hours', rating: '4.7/5', desc: 'UN, NATO, World Bank, IMF, and international organizations.' }
    ],
    evs: [
        { title: 'Environmental Science Basics', badge: 'Beginner', icon: 'fa-leaf', time: '40 hours', rating: '4.8/5', desc: 'Ecosystem, biosphere, and environmental principles.' },
        { title: 'Climate Change & Global Warming', badge: 'Intermediate', icon: 'fa-temperature-hot', time: '45 hours', rating: '4.8/5', desc: 'Climate science, greenhouse effect, and mitigation strategies.' },
        { title: 'Biodiversity & Conservation', badge: 'Intermediate', icon: 'fa-trees', time: '42 hours', rating: '4.7/5', desc: 'Species diversity, endangered species, and conservation efforts.' },
        { title: 'Pollution Control', badge: 'Intermediate', icon: 'fa-smog', time: '40 hours', rating: '4.7/5', desc: 'Air, water, soil pollution causes, effects, and prevention.' },
        { title: 'Renewable Energy', badge: 'Intermediate', icon: 'fa-sun', time: '45 hours', rating: '4.8/5', desc: 'Solar, wind, hydro, and sustainable energy solutions.' },
        { title: 'Waste Management', badge: 'Beginner', icon: 'fa-recycle', time: '30 hours', rating: '4.6/5', desc: 'Waste disposal, recycling, and circular economy principles.' },
        { title: 'Water Resources', badge: 'Intermediate', icon: 'fa-water', time: '38 hours', rating: '4.7/5', desc: 'Water cycle, conservation, and sustainable water management.' },
        { title: 'Sustainable Development', badge: 'Advanced', icon: 'fa-globe-asia', time: '50 hours', rating: '4.8/5', desc: 'SDGs, sustainable practices, and green development.' },
        { title: 'Urban Ecology', badge: 'Intermediate', icon: 'fa-city', time: '40 hours', rating: '4.7/5', desc: 'Urban ecosystems, green cities, and environmental planning.' }
    ],
    'soft-skills': [
        { title: 'Communication Skills', badge: 'Beginner', icon: 'fa-comments', time: '25 hours', rating: '4.6/5', desc: 'Improve verbal and written communication for professional success.' },
        { title: 'Leadership & Teamwork', badge: 'Intermediate', icon: 'fa-handshake', time: '30 hours', rating: '4.7/5', desc: 'Develop leadership qualities and master team collaboration.' },
        { title: 'Time Management', badge: 'Beginner', icon: 'fa-brain', time: '20 hours', rating: '4.8/5', desc: 'Learn effective techniques to manage your time and boost productivity.' },
        { title: 'Emotional Intelligence', badge: 'Intermediate', icon: 'fa-heart', time: '28 hours', rating: '4.7/5', desc: 'Understanding emotions and improving interpersonal relationships.' },
        { title: 'Critical Thinking', badge: 'Intermediate', icon: 'fa-lightbulb', time: '32 hours', rating: '4.8/5', desc: 'Problem-solving and analytical thinking skills.' },
        { title: 'Presentation Skills', badge: 'Beginner', icon: 'fa-presentation', time: '22 hours', rating: '4.7/5', desc: 'Master public speaking and presentation techniques.' },
        { title: 'Negotiation Skills', badge: 'Advanced', icon: 'fa-handshake', time: '35 hours', rating: '4.8/5', desc: 'Win-win negotiations and conflict resolution.' }
    ],
    'data-science': [
        { title: 'Python for Data Science', badge: 'Beginner', icon: 'fa-python', time: '45 hours', rating: '4.9/5', desc: 'Python libraries: NumPy, Pandas for data analysis.' },
        { title: 'Machine Learning Basics', badge: 'Intermediate', icon: 'fa-brain', time: '50 hours', rating: '4.8/5', desc: 'Supervised and unsupervised learning algorithms.' },
        { title: 'Deep Learning', badge: 'Advanced', icon: 'fa-neural-network', time: '60 hours', rating: '4.8/5', desc: 'Neural networks, CNN, RNN, and deep learning frameworks.' },
        { title: 'Data Visualization', badge: 'Beginner', icon: 'fa-chart-bar', time: '30 hours', rating: '4.7/5', desc: 'Matplotlib, Seaborn, and Tableau for visualizations.' },
        { title: 'Statistics for Data Science', badge: 'Intermediate', icon: 'fa-chart-line', time: '40 hours', rating: '4.8/5', desc: 'Probability, regression, and statistical analysis.' },
        { title: 'AI & NLP', badge: 'Advanced', icon: 'fa-comment-dots', time: '55 hours', rating: '4.8/5', desc: 'Natural Language Processing and AI applications.' },
        { title: 'Big Data Analytics', badge: 'Advanced', icon: 'fa-database', time: '55 hours', rating: '4.7/5', desc: 'Hadoop, Spark, and big data technologies.' },
        { title: 'Predictive Modeling', badge: 'Advanced', icon: 'fa-crystal-ball', time: '50 hours', rating: '4.8/5', desc: 'Build predictive models and forecasting solutions.' },
        { title: 'Computer Vision', badge: 'Advanced', icon: 'fa-eye', time: '55 hours', rating: '4.7/5', desc: 'Image processing, object detection, and face recognition.' },
        { title: 'Time Series Analysis', badge: 'Intermediate', icon: 'fa-chart-area', time: '40 hours', rating: '4.8/5', desc: 'Analyze and forecast time-dependent data.' },
        { title: 'SQL for Data Analysis', badge: 'Beginner', icon: 'fa-database', time: '35 hours', rating: '4.9/5', desc: 'Advanced SQL querying and data manipulation.' }
    ],
    placement: [
        { title: 'Aptitude & Reasoning', badge: 'Intensive', icon: 'fa-calculator', time: '60 hours', rating: '4.9/5', desc: 'Logical reasoning and quantitative skills for placements.' },
        { title: 'Interview Preparation', badge: 'Intensive', icon: 'fa-person-booth', time: '35 hours', rating: '4.8/5', desc: 'Technical and HR interviews with mock sessions.' },
        { title: 'Resume Building', badge: 'Beginner', icon: 'fa-file-alt', time: '15 hours', rating: '4.7/5', desc: 'Create impressive resume and LinkedIn profile.' },
        { title: 'Group Discussion Skills', badge: 'Intermediate', icon: 'fa-users', time: '20 hours', rating: '4.7/5', desc: 'Master group discussion and communication in GDs.' },
        { title: 'Coding Preparation', badge: 'Advanced', icon: 'fa-code', time: '50 hours', rating: '4.8/5', desc: 'Data structures and algorithms for coding interviews.' },
        { title: 'Soft Skills for Placement', badge: 'Intermediate', icon: 'fa-handshake', time: '25 hours', rating: '4.8/5', desc: 'Personality development and professional etiquette.' }
    ]
};

// Course Type Selection Handler
courseTypeCards.forEach(card => {
    card.addEventListener('click', () => {
        const courseType = card.getAttribute('data-type');
        showCoursesByType(courseType);
        
        // Get category title
        const categoryTitle = card.querySelector('h3').textContent;
        document.getElementById('selected-category-title').textContent = categoryTitle;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Function to convert course title to ID
function getTitleToIdMap() {
    return {
        'C Programming': 'c-programming',
        'Python Basics': 'python-basics',
        'Web Development 101': 'web-development',
        'Java Fundamentals': 'java-fundamentals',
        'C++ & OOP': 'cpp-oop',
        'React & Modern JS': 'react-js',
        'Backend with Node.js': 'nodejs-backend',
        'Databases & SQL': 'databases-sql'
    };
}

function showCoursesByType(type) {
    const categoriesView = document.getElementById('categories-view');
    const coursesView = document.getElementById('courses-view');
    const coursesContainer = document.getElementById('courses-container');
    
    // Clear container
    coursesContainer.innerHTML = '';
    
    // Get courses for this type
    const courses = coursesData[type] || [];
    const titleToIdMap = getTitleToIdMap();
    
    // Create course cards
    courses.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        const courseId = titleToIdMap[course.title] || course.title.toLowerCase().replace(/\s+/g, '-');
        
        courseCard.innerHTML = `
            <div class="course-badge">${course.badge}</div>
            <div class="course-icon">
                <i class="fas ${course.icon}"></i>
            </div>
            <h2>${course.title}</h2>
            <p>${course.desc}</p>
            <div class="course-meta">
                <span><i class="fas fa-clock"></i> ${course.time}</span>
                <span><i class="fas fa-star"></i> ${course.rating}</span>
            </div>
            <button class="course-btn" data-course-id="${courseId}">Explore Course</button>
        `;
        coursesContainer.appendChild(courseCard);
        
        // Add click handler to the button
        const btn = courseCard.querySelector('.course-btn');
        btn.addEventListener('click', function() {
            const cId = this.getAttribute('data-course-id');
            window.location.href = `course-details.html?course=${cId}`;
        });
    });
    
    // Show courses view, hide categories
    categoriesView.style.display = 'none';
    coursesView.style.display = 'block';
}

// Back to Categories Button
const backBtn = document.getElementById('back-to-categories');
if (backBtn) {
    backBtn.addEventListener('click', () => {
        document.getElementById('categories-view').style.display = 'block';
        document.getElementById('courses-view').style.display = 'none';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Learning Skills Section Handler
skillBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const skill = btn.getAttribute('data-skill');
        showSkillContent(skill);
        
        // Update active button
        skillBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Scroll to content
        setTimeout(() => {
            document.querySelector('.skill-content').scrollIntoView({ behavior: 'smooth' });
        }, 100);
    });
});

function showSkillContent(skill) {
    // Hide all skill contents
    document.querySelectorAll('.skill-content').forEach(content => {
        content.style.display = 'none';
    });
    
    // Show selected skill content
    const selectedContent = document.getElementById(`${skill}-content`);
    if (selectedContent) {
        selectedContent.style.display = 'block';
        selectedContent.style.animation = 'none';
        setTimeout(() => {
            selectedContent.style.animation = 'fadeInUp 0.8s ease-out';
        }, 10);
    }
}

// Tab functionality for Reading section
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        
        // Update active tab button
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Hide all tab contents
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        // Show selected tab content
        const selectedTab = document.getElementById(`${tab}-reading`);
        if (selectedTab) {
            selectedTab.classList.add('active');
            selectedTab.style.animation = 'none';
            setTimeout(() => {
                selectedTab.style.animation = 'fadeInUp 0.6s ease-out';
            }, 10);
        }
    });
});

// Category selection and roadmap display
categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        showRoadmap(category);
        // Scroll to roadmap section
        setTimeout(() => {
            document.getElementById('roadmap').scrollIntoView({ behavior: 'smooth' });
        }, 100);
    });
});

function showRoadmap(category) {
    // Hide all roadmaps
    roadmapSections.forEach(section => {
        section.style.display = 'none';
    });
    
    // Show selected roadmap
    const selectedRoadmap = document.getElementById(`roadmap-${category}`);
    if (selectedRoadmap) {
        selectedRoadmap.style.display = 'block';
        // Trigger animation
        selectedRoadmap.style.animation = 'none';
        setTimeout(() => {
            selectedRoadmap.style.animation = 'fadeInUp 0.8s ease-out';
        }, 10);
    }
}

// Course filtering
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        filterCourses(filterValue);
    });
});

function filterCourses(filter) {
    courseCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.6s ease-out';
        } else {
            card.style.display = 'none';
        }
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Add scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `fadeInUp 0.8s ease-out forwards`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards and sections for animation
document.querySelectorAll('.category-card, .feature-card, .course-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Hamburger menu toggle (for mobile)
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        hamburger.classList.toggle('active');
    });
}

// CTA Button functionality
document.querySelectorAll('.cta-button').forEach(btn => {
    btn.addEventListener('click', () => {
        document.getElementById('guidance').scrollIntoView({ behavior: 'smooth' });
    });
});

// Floating Card Navigation
const floatingCards = document.querySelectorAll('.floating-card');
floatingCards.forEach(card => {
    card.addEventListener('click', () => {
        const cardText = card.querySelector('span').textContent.trim().toLowerCase();
        
        if (cardText === 'learn') {
            window.location.href = 'learning.html';
        } else if (cardText === 'practice') {
            window.location.href = 'practice.html';
        } else if (cardText === 'work') {
            document.getElementById('guidance').scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add cursor pointer to floating cards
floatingCards.forEach(card => {
    card.style.cursor = 'pointer';
});

// Add parallax effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPosition = `0 ${scrolled * 0.5}px`;
    }
});

// Active navigation link
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Animate numbers on scroll
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Add ripple effect to buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Personalized Roadmap Modal Functions
let selectedDomain = null;

function showPersonalizedRoadmap() {
    const modal = document.getElementById('roadmapModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeRoadmapModal() {
    const modal = document.getElementById('roadmapModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    selectedDomain = null;
    
    // Reset domain options
    document.querySelectorAll('.domain-option').forEach(option => {
        option.classList.remove('active');
    });
    
    // Reset confirm button
    const confirmBtn = document.getElementById('confirmBtn');
    confirmBtn.disabled = true;
    confirmBtn.style.opacity = '0.5';
    confirmBtn.style.cursor = 'not-allowed';
}

function selectDomain(category) {
    selectedDomain = category;
    
    // Update visual selection
    document.querySelectorAll('.domain-option').forEach(option => {
        option.classList.remove('active');
    });
    
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
    
    // Enable confirm button with animation
    const confirmBtn = document.getElementById('confirmBtn');
    confirmBtn.disabled = false;
    confirmBtn.style.opacity = '1';
    confirmBtn.style.cursor = 'pointer';
}

function confirmRoadmapSelection() {
    if (!selectedDomain) return;
    
    closeRoadmapModal();
    
    // Show the roadmap with animation
    showRoadmap(selectedDomain);
    
    // Scroll to roadmap section
    setTimeout(() => {
        document.getElementById('roadmap').scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

// Close modal when clicking outside
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('roadmapModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeRoadmapModal();
            }
        });
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeRoadmapModal();
    }
});

// Smooth fade in on page load
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('[animation], .navbar, .hero, .category-section');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.offsetHeight; // Trigger reflow
        el.style.transition = `opacity 0.8s ease-out ${index * 0.1}s`;
        el.style.opacity = '1';
    });
});

console.log('FUTURE GOAL HUB - Career Guidance Website Loaded Successfully!');

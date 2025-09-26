// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 个人作品集网站已加载完成');
    
    // 初始化所有功能
    initNavigation();
    initSmoothScroll();
    initContactForm();
    initProjectInteractions();
    initScrollAnimations();
    initLanguageSwitcher();
    initParticleEffect();
    initTypingEffect();
});

// 语言切换功能
const translations = {
    zh: {
        'logo': 'L',
        'nav-home': '首页',
        'nav-about': '关于我',
        'nav-projects': '项目',
        'nav-contact': '联系',
        'hero-title': 'L - 全栈开发工程师',
        'hero-subtitle': '专注于现代Web技术，创造卓越的数字体验',
        'hero-cta': '查看作品',
        'about-title': '关于我',
        'about-intro': '我是L，一名拥有5年经验的全栈开发工程师，专注于现代Web技术栈。我热爱创造优雅、高效的解决方案，致力于为用户提供卓越的数字体验。',
        'about-intro-text1': '我是一名充满热情的全栈开发工程师，拥有5年的开发经验。专注于构建高质量、用户友好的Web应用程序。',
        'about-intro-text2': '我热爱技术创新，喜欢解决复杂的技术问题，追求代码的优雅和高效。',
        'about-education': '教育背景：计算机科学学士学位，北京大学，2019年毕业',
        'about-work': '工作经历：曾就职于字节跳动、阿里巴巴等知名互联网公司，参与多个大型项目的开发',
        'profile-img-alt': '专业个人照片',
        'timeline-title': '工作经历',
        'timeline-1-date': '2023年1月 - 至今',
        'timeline-1-title': '高级前端工程师 - 字节跳动',
        'timeline-1-desc': '负责TikTok创作者平台的前端开发，优化用户体验，提升平台性能',
        'timeline-2-date': '2021年6月 - 2022年12月',
        'timeline-2-title': '阿里巴巴 - 全栈开发工程师',
        'timeline-2-desc': '参与淘宝商家后台系统开发，负责订单管理和数据分析模块的设计与实现',
        'timeline-3-date': '2019年7月 - 2021年5月',
        'timeline-3-title': '创业团队 - 初级开发工程师',
        'timeline-3-desc': '作为创始团队成员，参与产品从0到1的开发过程，积累了丰富的项目经验',
        'skills-title': '技能专长',
        'skill-frontend': '前端技术',
        'skills-frontend': '前端技术：',
        'skills-frontend-list': 'React, Vue.js, Angular, TypeScript, Webpack, Sass/Less',
        'skill-backend': '后端技术',
        'skills-backend': '后端技术：',
        'skills-backend-list': 'Node.js, Python, Java, Spring Boot, Express.js, Django',
        'skills-devops': '运维与工具：',
        'skills-devops-list': 'Docker, Kubernetes, AWS, Git, Jenkins, Nginx',
        'skill-react-vue': 'React / Vue.js',
        'skill-typescript': 'TypeScript / ES6+',
        'skill-next-nuxt': 'Next.js / Nuxt.js',
        'skill-webpack-vite': 'Webpack / Vite',
        'skill-tailwind': 'Tailwind CSS / Bootstrap',
        'skill-node-express': 'Node.js / Express',
        'skill-python-django': 'Python / Django',
        'skill-go-gin': 'Go / Gin',
        'skill-databases': 'MySQL / MongoDB / Redis',
        'skill-cache': 'Redis / Memcached',
        'skill-docker-k8s': 'Docker / Kubernetes',
        'skill-cloud': 'AWS / 阿里云',
        'skill-cicd': 'CI/CD',
        'skill-git-linux': 'Git / Linux',
        'skill-microservices': '微服务架构',
        'stats-title': '个人数据',
        'stat-1-number': '50+',
        'stat-1-label': '完成项目',
        'stat-2-number': '1000+',
        'stat-2-label': '服务用户',
        'stat-3-number': '5年',
        'stat-3-label': '工作经验',
        'achievements-title': '个人成就',
        'achievement-1-title': '清华大学优秀毕业生',
        'achievement-1-desc': '以优异成绩毕业于清华大学计算机科学与技术专业，获得优秀毕业生荣誉称号',
        'achievement-2-title': '微软MVP',
        'achievement-2-desc': '微软最有价值专家，在.NET和Azure技术领域做出杰出贡献',
        'achievement-3-title': '华为开发者认证',
        'achievement-3-desc': '华为云开发者认证专家，精通华为云服务和开发工具',
        'projects-title': '项目展示',
        'project-tech': '技术栈',
        'project-1-title': '数据分析平台',
        'project-1-desc': '基于React和Node.js的数据分析平台，提供实时数据可视化和报表功能。使用TypeScript开发，确保代码质量和类型安全。',
        'project-1-tech': 'Python, React, Django, PostgreSQL, Redis',
        'project-1-link': '查看项目',
        'project-1-img-alt': '数据分析项目',
        'project-2-title': '智能健康管理App',
        'project-2-desc': '基于React Native的跨平台健康监测应用，集成AI算法提供个性化健康建议',
        'project-2-tech': 'React Native, Node.js, MongoDB, TensorFlow.js',
        'project-2-link': '查看项目',
        'project-2-img-alt': '移动应用项目',
        'project-3-title': '现代电商平台',
        'project-3-desc': '全栈电商平台解决方案，包含商品管理、订单处理、支付集成等完整功能',
        'project-3-tech': 'Vue.js, Spring Boot, MySQL, Redis, Docker',
        'project-3-link': '查看项目',
        'project-3-img-alt': '电商网站项目',
        'contact-title': '联系我',
        'contact-name': '姓名：',
        'contact-email': '邮箱：',
        'contact-phone': '电话：',
        'contact-address': '地址：',
        'contact-message': '留言',
        'contact-submit': '发送消息',
        'contact-info-title': '联系信息',
        'contact-email-label': '邮箱：',
        'contact-email-value': '2574152749@qq.com',
        'contact-phone-label': '电话：',
        'contact-address': '地址：',
        'contact-address-value': '中国，北京',
        'contact-social': '社交媒体',
        'contact-email': '邮箱：',
        'contact-github': '🐙',
        'footer-copyright': '© 2024 L - 个人作品集. 保留所有权利.',
        'footer-github': '🐙'
    },
    en: {
        'logo': 'L',
        'nav-home': 'Home',
        'nav-about': 'About',
        'nav-projects': 'Projects',
        'nav-contact': 'Contact',
        'hero-title': 'L - Full Stack Developer',
        'hero-subtitle': 'Focused on modern web technologies, creating exceptional digital experiences',
        'hero-cta': 'View Portfolio',
        'about-title': 'About Me',
        'about-intro': 'I am L, a full stack developer with 5 years of experience, specializing in modern web technology stacks. I love creating elegant and efficient solutions, committed to providing excellent digital experiences for users.',
        'about-intro-text1': 'I am a passionate full stack developer with 5 years of experience, focused on building high-quality, user-friendly web applications.',
        'about-intro-text2': 'I am passionate about technological innovation, enjoy solving complex technical problems, and pursue elegant and efficient code.',
        'about-education': 'Education: Bachelor of Computer Science, Peking University, Graduated 2019',
        'about-work': 'Experience: Worked at ByteDance, Alibaba and other well-known internet companies, participated in multiple large-scale projects',
        'profile-img-alt': 'Professional Profile Photo',
        'timeline-title': 'Work Experience',
        'timeline-1-date': 'Jan 2023 - Present',
        'timeline-1-title': 'Senior Frontend Engineer - ByteDance',
        'timeline-1-desc': 'Led frontend development for TikTok Creator Platform, optimizing user experience and improving platform performance through advanced React techniques and performance optimization strategies',
        'timeline-2-date': 'Jun 2021 - Dec 2022',
        'timeline-2-title': 'Alibaba - Full Stack Developer',
        'timeline-2-desc': 'Participated in Taobao merchant backend system development, responsible for order management and data analysis module design and implementation',
        'timeline-3-date': 'Jul 2019 - May 2021',
        'timeline-3-title': 'Startup Team - Junior Developer',
        'timeline-3-desc': 'As a founding team member, participated in product development from 0 to 1, gaining valuable experience in full product lifecycle and startup environment',
        'skills-title': 'Technical Skills',
        'skill-frontend': 'Frontend',
        'skill-react-vue': 'React / Vue.js',
        'skill-typescript': 'TypeScript / ES6+',
        'skill-next-nuxt': 'Next.js / Nuxt.js',
        'skill-webpack-vite': 'Webpack / Vite',
        'skill-tailwind': 'Tailwind CSS / Bootstrap',
        'skill-backend': 'Backend',
        'skill-node-express': 'Node.js / Express',
        'skill-python-django': 'Python / Django',
        'skill-go-gin': 'Go / Gin',
        'skill-databases': 'MySQL / MongoDB / Redis',
        'skill-cache': 'Redis / Memcached',
        'skill-devops': 'DevOps & Tools',
        'skill-docker-k8s': 'Docker / Kubernetes',
        'skill-cloud': 'AWS / Alibaba Cloud',
        'skill-cicd': 'CI/CD',
        'skill-git-linux': 'Git / Linux',
        'skill-microservices': 'Microservices',
        'skills-frontend': 'Frontend:',
        'skills-frontend-list': 'React, Vue.js, Angular, TypeScript, Webpack, Sass/Less',
        'skill-backend': 'Backend',
        'skills-backend': 'Backend:',
        'skills-backend-list': 'Node.js, Python, Java, Spring Boot, Express.js, Django',
        'skills-devops': 'DevOps & Tools:',
        'skills-devops-list': 'Docker, Kubernetes, AWS, Git, Jenkins, Nginx',
        'stats-title': 'Personal Stats',
        'stat-1-number': '50+',
        'stat-1-label': 'Projects Completed',
        'stat-2-number': '1000+',
        'stat-2-label': 'Users Served',
        'stat-3-number': '5 Years',
        'stat-3-label': 'Experience',
        'achievements-title': 'Personal Achievements',
        'achievement-1-title': 'Tsinghua University Outstanding Graduate',
        'achievement-1-desc': 'Graduated with honors from Tsinghua University with a degree in Computer Science and Technology',
        'achievement-2-title': 'Microsoft MVP',
        'achievement-2-desc': 'Microsoft Most Valuable Professional, making outstanding contributions in .NET and Azure technologies',
        'achievement-3-title': 'Huawei Developer Certification',
        'achievement-3-desc': 'Huawei Cloud Developer Certification Expert, proficient in Huawei cloud services and development tools',
        'projects-title': 'Projects',
        'project-tech': 'Tech Stack',
        'project-1-title': 'Data Analytics Platform',
        'project-1-desc': 'A data analytics platform based on Python and React, providing real-time data visualization and intelligent report generation functions.',
        'project-1-tech': 'Python, React, Django, PostgreSQL, Redis',
        'project-1-link': 'View Project',
        'project-1-img-alt': 'Data Analytics Project',
        'project-2-title': 'Smart Health Management App',
        'project-2-desc': 'Cross-platform mobile application developed with React Native, integrating AI health recommendations, exercise tracking, and nutrition management features.',
        'project-2-tech': 'React Native, Node.js, MongoDB, TensorFlow.js',
        'project-2-link': 'View Project',
        'project-2-img-alt': 'Mobile App Project',
        'project-3-title': 'Modern E-commerce Platform',
        'project-3-desc': 'Full-stack e-commerce solution built with Vue.js and Node.js, supporting real-time chat, intelligent recommendations, and payment integration.',
        'project-3-tech': 'Vue.js, Spring Boot, MySQL, Redis, Docker',
        'project-3-link': 'View Project',
        'project-3-img-alt': 'E-commerce Website Project',
        'contact-title': 'Contact Me',
        'contact-name': 'Name:',
        'contact-email': 'Email:',
        'contact-phone': 'Phone:',
        'contact-address': 'Address:',
        'contact-message': 'Message',
        'contact-submit': 'Send Message',
        'contact-info-title': 'Contact Information',
        'contact-email-label': 'Email:',
        'contact-email-value': '2574152749@qq.com',
        'contact-phone-label': 'Phone:',
        'contact-address': 'Address:',
        'contact-address-value': 'Beijing, China',
        'contact-social': 'Social Media',
        'contact-email': 'Email:',
        'contact-github': '🐙',
        'footer-copyright': '© 2024 L - Personal Portfolio. All rights reserved.',
        'footer-github': '🐙'
    }
};

let currentLang = 'zh';

function switchLanguage(lang) {
    currentLang = lang;
    
    // 更新按钮状态
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        }
    });
    
    // 更新页面文本
    document.querySelectorAll('[data-lang]').forEach(element => {
        const key = element.dataset.lang;
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // 保存语言偏好
    localStorage.setItem('language', lang);
}

// 初始化语言切换器
function initLanguageSwitcher() {
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            switchLanguage(btn.dataset.lang);
        });
    });
    
    // 恢复用户偏好语言
    const savedLang = localStorage.getItem('language') || 'zh';
    switchLanguage(savedLang);
}

// 粒子效果
function initParticleEffect() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    
    document.body.appendChild(particlesContainer);
    
    // 创建粒子
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.6 + 0.1});
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: float ${Math.random() * 6 + 4}s ease-in-out infinite;
        `;
        particlesContainer.appendChild(particle);
    }
}

// 打字机效果
function initTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    
    if (heroTitle && heroSubtitle) {
        const titleText = heroTitle.textContent;
        const subtitleText = heroSubtitle.textContent;
        
        heroTitle.textContent = '';
        heroSubtitle.textContent = '';
        
        // 标题打字效果
        let titleIndex = 0;
        const typeTitle = () => {
            if (titleIndex < titleText.length) {
                heroTitle.textContent += titleText.charAt(titleIndex);
                titleIndex++;
                setTimeout(typeTitle, 100);
            } else {
                // 开始副标题打字效果
                let subtitleIndex = 0;
                const typeSubtitle = () => {
                    if (subtitleIndex < subtitleText.length) {
                        heroSubtitle.textContent += subtitleText.charAt(subtitleIndex);
                        subtitleIndex++;
                        setTimeout(typeSubtitle, 50);
                    }
                };
                setTimeout(typeSubtitle, 500);
            }
        };
        
        setTimeout(typeTitle, 500);
    }
}

// 导航栏功能
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // 移动端菜单切换
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // 添加动画效果到汉堡菜单
            const spans = this.querySelectorAll('span');
            this.classList.toggle('active');
            
            if (this.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // 点击导航链接时关闭移动端菜单
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            if (navToggle) {
                navToggle.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
    
    // 滚动时添加导航栏阴影效果
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });
}

// 平滑滚动功能
function initSmoothScroll() {
    const viewWorkBtn = document.getElementById('viewWorkBtn');
    
    if (viewWorkBtn) {
        viewWorkBtn.addEventListener('click', function() {
            const projectsSection = document.getElementById('projects');
            if (projectsSection) {
                projectsSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // 为所有导航链接添加平滑滚动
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
}

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 联系表单功能
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // 简单的表单验证
            if (validateForm(name, email, message)) {
                // 模拟发送过程
                showLoadingState();
                
                // 模拟异步提交
                setTimeout(() => {
                    hideLoadingState();
                    showSuccessMessage();
                    this.reset();
                }, 2000);
            }
        });
    }
}

// 表单验证
function validateForm(name, email, message) {
    if (!name || name.trim().length < 2) {
        showError('请输入有效的姓名（至少2个字符）');
        return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        showError('请输入有效的邮箱地址');
        return false;
    }
    
    if (!message || message.trim().length < 10) {
        showError('留言内容至少需要10个字符');
        return false;
    }
    
    return true;
}

// 显示加载状态
function showLoadingState() {
    const submitButton = document.querySelector('.submit-button');
    if (submitButton) {
        submitButton.innerHTML = '发送中...';
        submitButton.disabled = true;
    }
}

// 隐藏加载状态
function hideLoadingState() {
    const submitButton = document.querySelector('.submit-button');
    if (submitButton) {
        submitButton.innerHTML = '发送消息';
        submitButton.disabled = false;
    }
}

// 显示成功消息
function showSuccessMessage() {
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #4CAF50;
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
        ">
            ✓ 消息发送成功！我会尽快回复您。
        </div>
    `;
    
    document.body.appendChild(successMessage);
    
    // 3秒后移除消息
    setTimeout(() => {
        successMessage.remove();
    }, 3000);
}

// 显示错误消息
function showError(message) {
    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #f44336;
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
        ">
            ✗ ${message}
        </div>
    `;
    
    document.body.appendChild(errorMessage);
    
    // 3秒后移除消息
    setTimeout(() => {
        errorMessage.remove();
    }, 3000);
}

// 项目交互功能
function initProjectInteractions() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        // 添加鼠标跟踪效果
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
        
        // 为项目链接添加点击事件
        const projectLinks = card.querySelectorAll('.project-link');
        projectLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // 创建模态框显示项目详情
                showProjectModal(this.closest('.project-card'));
            });
        });
    });
}

// 主题切换功能
function initThemeSwitcher() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    // 检查本地存储中的主题设置
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeIcon.textContent = '☀️';
    }
    
    // 主题切换事件
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            themeIcon.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        }
        
        // 添加切换动画效果
        themeToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);
    });
}

// 初始化主题切换器
document.addEventListener('DOMContentLoaded', function() {
    initThemeSwitcher();
});

// 显示项目模态框
function showProjectModal(projectCard) {
    const projectTitle = projectCard.querySelector('h3').textContent;
    const projectDescription = projectCard.querySelector('p').textContent;
    
    const modal = document.createElement('div');
    modal.className = 'project-modal';
    modal.innerHTML = `
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease-out;
        ">
            <div style="
                background-color: white;
                padding: 2rem;
                border-radius: 10px;
                max-width: 500px;
                width: 90%;
                text-align: center;
                animation: slideInUp 0.3s ease-out;
            ">
                <h3 style="margin-bottom: 1rem; color: #2c3e50;">${projectTitle}</h3>
                <p style="margin-bottom: 1.5rem; color: #666;">${projectDescription}</p>
                <p style="margin-bottom: 1.5rem; color: #888;">这是一个演示项目。在实际项目中，这里会显示更多详细信息。</p>
                <button onclick="this.closest('.project-modal').remove()" style="
                    background-color: #3498db;
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 5px;
                    cursor: pointer;
                ">关闭</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 点击背景关闭模态框
    modal.addEventListener('click', function(e) {
        if (e.target === modal.firstChild) {
            modal.remove();
        }
    });
}

// 滚动动画
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 观察需要动画的元素
    const animatedElements = document.querySelectorAll('.project-card, .about-content, .contact-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// 添加CSS动画样式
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
    
    @keyframes slideInUp {
        from {
            transform: translateY(30px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
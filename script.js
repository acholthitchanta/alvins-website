document.addEventListener('DOMContentLoaded', () => {
    const contentContainer = document.querySelector('body > :not(#loading-screen)');
    if (contentContainer) {
        contentContainer.style.display = 'none';
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) sidebar.style.display = 'none';
    }

    document.body.style.overflow = 'hidden';

    const gallery = document.querySelector(".gallery");
    const imageCount = 15;

  if (gallery){
    for (let i = 1; i <= imageCount; i++) {
        const img = document.createElement("img");
        img.className = "photograph";
        img.src = `images/pic${i}.jpeg`;
        gallery.appendChild(img);
    }
  }

});

function showSideBar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.add('open');
    document.body.classList.add('sidebar-open');
}

function hideSideBar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.remove('open');
    document.body.classList.remove('sidebar-open');
}

window.addEventListener('load', () => {
    const loadingScreen = document.querySelector('#loading-screen');
    const contentContainer = document.querySelector('body > :not(#loading-screen)');
    if (loadingScreen && contentContainer) {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            contentContainer.style.display = 'block';
            document.body.style.overflowY = 'auto';
            const sidebar = document.querySelector('.sidebar');
            if (sidebar) sidebar.style.display = '';
        }, 500);
    }


});

const scrollElements = document.querySelectorAll(
    '.box h2, #about-me, .gallery, #skills, #contact > *:not(#social-media), #social-media'
);

const elementInView= (el, scrollOffset = 20) =>{
    const elementTop = el.getBoundingClientRect().top;

    return(
        elementTop <= ((window.innerHeight || document.documentElement.clientHeight) - scrollOffset)
    );
};

const displayScrollElement = (element, animation) => {
    element.classList.add(animation);
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el,20)){
            if (el.matches('.box h2')) displayScrollElement(el,"shift-up")
            if (el.matches('#about-me')){
                const logoSlider = document.querySelectorAll('.animate');
                    logoSlider.forEach((logo, i) => {
                        setTimeout(() => {
                            displayScrollElement(logo, "shift-left");
                            logo.style.opacity = '1';
                        }, i * 150); 
                });
            }
            if (el.matches('#skills')) {
                const logoSlider = document.querySelectorAll('.skill');
                logoSlider.forEach((logo, i) => {
                    setTimeout(() => {
                        displayScrollElement(logo, "shift-up");
                        logo.style.opacity = '1';
                    }, i * 200); 
                });
            }
            else if (el.matches('.gallery')){
                const logoSlider = document.querySelectorAll('.photograph');
                logoSlider.forEach((logo, i) => {
                    setTimeout(() => {
                        displayScrollElement(logo, "shift-left");
                        logo.style.opacity = '1';
                    }, i * 100); 
                });
            }
            else if (el.matches('#contact > *')) displayScrollElement(el, "shift-up");
            el.style.opacity = '1';
        }
    })
}

window.addEventListener('scroll', () => {
    handleScrollAnimation();
})


const nav = document.querySelector('nav');
const aboutMeSection = document.querySelector('#about-me');

const aboutMeObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                nav.style.top = "0";
                nav.style.transform = "";
                nav.classList.add('slide-in-animation');
                nav.style.position = "sticky";
            } else if (entry.boundingClientRect.top > 0) {
                nav.style.position = "static";
                nav.classList.remove('slide-in-animation');
                nav.style.transform = "none";
            }
        });
    },
    { 
        root: null, 
        threshold: 0.1,
        rootMargin: '0px'
    }
);

if (aboutMeSection) {
    aboutMeObserver.observe(aboutMeSection);
}
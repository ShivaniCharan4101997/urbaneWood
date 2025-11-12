gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ----------------------
// 1️⃣ Site title animation
// ----------------------
gsap.fromTo(
    '.site-title',
    { y: '-500px', scale: 4 },
    {
        y: 0,
        scale: 2,
        ease: 'expoScale(0.5, 7, none)',
        scrollTrigger: {
            trigger: ".site-title",
            scrub: 2,
            end: 'bottom top',
            invalidateOnRefresh: true,
        }
    }
);

// ----------------------
// 2️⃣ Discover section
// ----------------------
const discover_tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".slides-container",
        start: "top 60%",
        end: "bottom 30%",
        scrub: 3,
    }
});

discover_tl
    .to(".slide1", { y: 250, ease: "power2.out" })
    .to(".slide2", { y: 250, ease: "power2.out" })
    .to(".slide3", { y: 250, ease: "power2.out" })
    .to(".slide4", { y: 250, ease: "power2.out" });

// ----------------------
// 3️⃣ Round image section
// ----------------------
gsap.to('#round-image', {
    clipPath: 'circle(100% at 50% 50%)',
    scrollTrigger: {
        trigger: ".image-container",
        start: "top 40%",
        end: "bottom top",
        scrub: 3,
        pin: true,
        onEnter: () => gsap.to(document.body, { duration: 1, className: "+=dark-theme" }),
        onLeaveBack: () => gsap.to(document.body, { duration: 1, className: "-=dark-theme" }),
    }
});

// ----------------------
// 4️⃣ Furniture box animation
// ----------------------
const gridRows = gsap.utils.toArray('.grid-items');

gridRows.forEach(row => {
    const boxes = row.querySelectorAll('.box');
    boxes.forEach(box => {
        gsap.from(box, {
            y: 300,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: box,
                start: "top 90%",
                end: "bottom 50%",
                scrub: 2,
            }
        });
    });
});

// ----------------------
// 5️⃣ Furniture title (sticky + changing text)
// ----------------------
const heading = document.querySelector('.furniture-title h2');

let text_h2 = gsap.timeline({
    scrollTrigger: {
        trigger: ".furniture-section .container",
        start: "top 60%",
        end: "bottom 10%",

        scrub: true,
        onEnter: () => {
            gsap.set(heading, { position: 'fixed', bottom: 0, zIndex: 100 });
        },
        onLeaveBack: () => {
            gsap.set(heading, { position: 'relative', bottom: 'auto', });
        }
    }
});

// ----------------------
// 6️⃣ Heading text change while scrolling
// ----------------------
const wrapperSections = gsap.utils.toArray('.grid-items');
const headingTexts = ['Furniture', 'Decor', 'Office', 'Tech'];

wrapperSections.forEach((section, i) => {
    ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => updateHeading(i),
        onEnterBack: () => updateHeading(i),
    });
});

function updateHeading(index) {
    heading.textContent = headingTexts[index] || 'Furniture';
}

// Initialize with first title
updateHeading(0);

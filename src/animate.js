import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

// Register plugin
gsap.registerPlugin(ScrollTrigger);

window.addEventListener("DOMContentLoaded", () => {
    const tl = gsap.timeline();

    // hero content animation
    gsap.from("#site-header", {
        y: -100,
        opacity: 0,
        duration: 0.8,
        ease: "power1.inOut",
    });

    gsap.from("#hero-left", {
        x: -300,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: "power1.inOut",
    });

    gsap.from("#hero-right", {
        x: 300,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: "power1.inOut",
    });

    // live streaming content animation
    const showTl = gsap.timeline({
        scrollTrigger: {
            trigger: "#livestreaming",
            start: "top center",
        },
    });

    showTl.from("#livestreaming-left", {
        x: -300,
        opacity: 0,
        duration: 1,
        ease: "power1.inOut",
    }, 'anim');

    showTl.from("#livestreaming-right", {
        x: 300,
        opacity: 0,
        duration: 1,
        ease: "power1.inOut",
    }, 'anim');


    // Plan section

    gsap.from('#plans h2', {
        y: 100,
        opacity: 0,
        duration: .8,
        ease: 'power1.in',
        scrollTrigger: {
            trigger: '#plans',
            start: 'top 70%',
        }
    });

    gsap.from('#basic-plan', {
        x: -300,
        opacity: 0,
        duration: .8,
        ease: 'power1.in',
        scrollTrigger: {
            trigger: '#plans',
            start: 'top 40%',
        }
    });

    gsap.from('#premium-plan', {
        y: 200,
        opacity: 0,
        duration: .8,
        ease: 'power1.in',
        scrollTrigger: {
            trigger: '#plans',
            start: 'top 40%',
        }
    });

    gsap.from('#plus-plan', {
        x: 300,
        opacity: 0,
        duration: .8,
        ease: 'power1.in',
        scrollTrigger: {
            trigger: '#plans',
            start: 'top 40%',
        }
    });

    // her world section animation

    gsap.from("#herworld-left", {
        x: -300,
        opacity: 0,
        duration: 1,
        ease: "power1.inOut",
        scrollTrigger: {
            trigger: "#herworld",
            start: 'top center',
        }
    });

    gsap.from("#herworld-right", {
        x: 300,
        opacity: 0,
        duration: 1,
        ease: "power1.inOut",
        scrollTrigger: {
            trigger: "#herworld",
            start: 'top center',
        }
    });

    // how it works section animation

    gsap.from("#howitworks-left", {
        x: -300,
        opacity: 0,
        duration: 1,
        ease: "power1.inOut",
        scrollTrigger: {
            trigger: "#howitworks",
            start: 'top center',
        }
    });

    gsap.from("#howitworks-right", {
        x: 300,
        opacity: 0,
        duration: 1,
        ease: "power1.inOut",
        scrollTrigger: {
            trigger: "#howitworks",
            start: 'top center',
        }
    });

});

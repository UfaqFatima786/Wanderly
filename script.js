gsap.registerPlugin(ScrollTrigger);

const loader = document.querySelector(".loader");
const introTimeline = gsap.timeline({defaults:{ease:"power3.out"}});
introTimeline.to(".loader-line i",{scaleX:1,duration:.8})
  .to(loader,{yPercent:-100,duration:.8,ease:"power4.inOut",delay:.15})
  .from(".hero-content .eyebrow",{y:25,opacity:0,duration:.6},"-=.25")
  .from(".hero h1",{y:70,opacity:0,duration:1},"-=.35")
  .from(".hero-copy",{y:25,opacity:0,duration:.7},"-=.55")
  .from(".hero-actions",{y:20,opacity:0,duration:.6},"-=.45")
  .from(".navbar > *",{y:-18,opacity:0,duration:.6,stagger:.1},"-=.8")
  .from(".hero-bottom",{opacity:0,duration:.6},"-=.3");

gsap.to(".hero-image",{scale:1, ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});

gsap.utils.toArray(".section-kicker").forEach(el=>{
  gsap.from(el,{x:-25,opacity:0,duration:.8,scrollTrigger:{trigger:el,start:"top 88%"}});
});
gsap.from(".intro-grid > *",{y:55,opacity:0,duration:1,stagger:.18,scrollTrigger:{trigger:".intro-grid",start:"top 78%"}});
gsap.from(".stats > *",{y:35,opacity:0,duration:.7,stagger:.12,scrollTrigger:{trigger:".stats",start:"top 85%"}});
gsap.from(".destination-card",{y:75,opacity:0,duration:1,stagger:.16,ease:"power3.out",scrollTrigger:{trigger:".destination-grid",start:"top 80%"}});
gsap.from(".section-heading > *",{y:45,opacity:0,duration:.8,stagger:.15,scrollTrigger:{trigger:".section-heading",start:"top 82%"}});
gsap.from(".quote-content > *",{y:45,opacity:0,duration:.9,stagger:.18,scrollTrigger:{trigger:".quote-section",start:"top 65%"}});
gsap.from(".experience-grid > *",{y:55,opacity:0,duration:1,stagger:.2,scrollTrigger:{trigger:".experience-grid",start:"top 78%"}});
gsap.from(".contact-inner > *",{y:35,opacity:0,duration:.8,stagger:.13,scrollTrigger:{trigger:".contact",start:"top 75%"}});
gsap.to(".contact-orb",{rotation:360,duration:45,repeat:-1,ease:"none"});

const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav-links");
menuButton.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>nav.classList.remove("open")));

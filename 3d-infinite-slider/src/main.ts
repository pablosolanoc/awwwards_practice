import './styles.css';

const slidesData = [
  {
    title: 'Contour Study',
    image:
      'https://images.unsplash.com/photo-1795897856388-85a61b9ad40f?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    title: 'Velum Drift',
    image:
      'https://images.unsplash.com/photo-1726156434753-7191678ca099?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    title: 'Quiet Exchange',
    image:
      'https://images.unsplash.com/photo-1793203565872-70636835adce?q=80&w=663&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    title: 'Earth Routine',
    image:
      'https://images.unsplash.com/photo-1795205124141-810288301129?q=80&w=663&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    title: 'Metal Echo',
    image:
      'https://images.unsplash.com/photo-1700056397353-d64ad7119a07?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    title: 'Still Form',
    image:
      'https://images.unsplash.com/photo-1791727634673-3100a37ffc90?q=80&w=755&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
];

const wheel = 0.0015;
const ease = 0.05;

const stage = document.querySelector('.stage');
const titleEl = document.querySelector('.slider-title');
const slideCount = slidesData.length;

let scroll = 0;
let scrollTarget = 0;
let activeSlide = -1;

const slides = slidesData.map((data) => {
  const slide = document.createElement('div');
  slide.className = 'slide';

  const image = document.createElement('div');
  image.className = 'slide-media';
  image.style.backgroundImage = `url('${data.image}')`;

  slide.appendChild(image);
  stage?.appendChild(slide);

  return { slide, image, imageScale: 1.25 };
});

function lerp(start: number, end: number, amount: number) {
  return start + (end - start) * amount;
}

function updateSlider() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  slides.forEach((item, slideIndex) => {
    const { slide, image } = item;

    let slideOffset = scroll - slideIndex;
    // 1.1 = 2.1 - 1;

    slideOffset -= slideCount * Math.floor(slideOffset / slideCount);

    // 0.01 = 1.10 - (6 * (1.10 / 6))

    // 0.01 >= 6 - 5
    if (slideOffset >= slideCount - 1) {
      slideOffset -= slideCount;
    }

    let imageTarget = 1.25;
    if (slideOffset > -1 && slideOffset < 0) {
      imageTarget = lerp(1.25, 1, slideOffset + 1);
    }

    if (slideOffset >= 0 && slideOffset < 1) {
      imageTarget = 1;
    }

    item.imageScale = lerp(item.imageScale, imageTarget, ease);
    image.style.transform = `scale(${item.imageScale * 1})`;

    if (slideOffset <= -1 || slideOffset >= 1) {
      slide.style.zIndex = 0;
      slide.style.transform = `translate3d(0, 0, -2000px) scale(0.01)`;
      return;
    }

    const newZIndex =
      Math.round((1 - Math.abs(slideOffset)) * 20) + (slideOffset > 0 ? 10 : 0);
    slide.style.zIndex = `${newZIndex}`;

    if (slideOffset <= 0) {
      const enterProgress = slideOffset + 1;
      slide.style.transformOrigin = 'center';
      slide.style.transform = `translate3d(0, 0, ${lerp(-700, 0, enterProgress)}px) scale(${lerp(0.4, 1, enterProgress)})`;
      return;
    }

    const dir = slideIndex % 2 === 0 ? -1 : 1;

    slide.style.transformOrigin = dir < 0 ? 'top left' : 'top right';
    slide.style.transform = `translate3d(${dir * vw * 0.3 * slideOffset}px, ${-vh * 0.75 * slideOffset}px, ${300 * slideOffset}px)
    rotateX(${40 * slideOffset}deg)
    rotateY(${dir * 50 * slideOffset}deg)
    rotateZ(${-dir * 20 * slideOffset}deg)
    scale(${1 + 0.5 * slideOffset})`;
  });

  const currentIndex =
    ((Math.round(scroll) % slideCount) + slideCount) % slideCount;

  if (currentIndex !== activeSlide) {
    activeSlide = currentIndex;
    if (titleEl) {
      // console.log(currentIndex);
      titleEl.innerHTML = slidesData[activeSlide].title;
    }
  }
}

window.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();

    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    // console.clear();
    // console.log({ deltaX: e.deltaX, deltaY: e.deltaY });
    scrollTarget += delta * wheel;
  },
  { passive: false },
);

function animate() {
  scroll = lerp(scroll, scrollTarget, ease);
  // console.clear();
  // console.log({ scroll, scrollTarget });
  updateSlider();
  requestAnimationFrame(animate);
}

animate();

// ;)
// const button = document.querySelector('.hello-btn');
// button?.addEventListener('click', () => {
//   scrollTarget = 1000009;
// });

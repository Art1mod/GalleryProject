
/* --- Configuration & State --- */
const scrollContainer = document.querySelector('.scroll-container'); // Main wrapper
const sections = Array.from(document.querySelectorAll('.page-section')); // List of sections
let isScrolling = false;
let rafId = null;

/* --- Helper: Get target top position relative to container --- */
function getTargetTopWithinContainer(target) {
  return target.offsetTop; 
}

/* --- Smooth Animation Function (Custom Easing) --- */
function smoothScrollTo(targetTop, duration = 100) {
  cancelAnimationFrame(rafId);
  const start = scrollContainer.scrollTop;
  const change = targetTop - start;
  const startTime = performance.now();

  function animate(time) {
    const elapsed = time - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease-in-out cubic function for smoother feel
    const t = progress;
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    
    scrollContainer.scrollTop = start + change * ease;

    if (progress < 1) {
      rafId = requestAnimationFrame(animate);
    } else {
      isScrolling = false;
    }
  }

  rafId = requestAnimationFrame(animate);
}

/* --- Trigger Scroll to Specific Section ID --- */
function scrollToSection(id, duration = 100) {
  if (isScrolling) return;
  const target = document.getElementById(id);
  if (!target) return;
  isScrolling = true;
  const top = getTargetTopWithinContainer(target);
  smoothScrollTo(top, duration);
}

/* --- Wheel Event Handler (The Core Logic) --- */
let wheelTimeout = null;

scrollContainer.addEventListener('wheel', (e) => {
    // 1. Define Exclusion Zones: Elements where we must NOT hijack the scroll
    const sidebar = document.querySelector('.filter-sidebar'); 
    const resultsFeed = document.querySelector('.results-feed'); 
    const categoryFilters = document.getElementById('category-filters'); 
    const locationFilters = document.getElementById('location-filters');

    // 2. Helper to check if cursor is over an element
    function isOverElement(el) {
        return el && el.contains(e.target);
    }

    // 3. CRITICAL CHECK:
    // If the mouse is over the sidebar or the results list, stop the script immediately.
    // We return early to let the browser handle standard scrolling for these inner elements.
    if (isOverElement(sidebar) || isOverElement(resultsFeed) || isOverElement(categoryFilters) || isOverElement(locationFilters)) {
        e.stopPropagation(); 
        return; // EXIT: Allow default browser behavior
    }

    /* --- Logic below runs only if mouse is NOT over an exclusion zone --- */
    
    e.preventDefault(); // Block default scroll to perform custom section snap
    
    if (isScrolling) return;

    // Calculate current position and determine next section
    const currentScrollTop = scrollContainer.scrollTop;
    const sectionHeight = window.innerHeight;
    const currentIndex = Math.round(currentScrollTop / sectionHeight);

    let nextIndex = currentIndex;
    
    // Determine direction
    if (e.deltaY > 0) nextIndex = Math.min(sections.length - 1, currentIndex + 1);
    else if (e.deltaY < 0) nextIndex = Math.max(0, currentIndex - 1);

    // Execute scroll if index changed
    if (nextIndex !== currentIndex) {
        scrollToSection(sections[nextIndex].id, 100);
    }

    clearTimeout(wheelTimeout);
    wheelTimeout = setTimeout(() => {}, 60);

}, { passive: false });

/* --- Keyboard Navigation (Arrow Keys / Page Up/Down) --- */
document.addEventListener('keydown', (e) => {
  if (isScrolling) return;
  const currentIndex = Math.round(scrollContainer.scrollTop / window.innerHeight);
  
  if (e.key === 'ArrowDown' || e.key === 'PageDown') {
    const next = Math.min(sections.length - 1, currentIndex + 1);
    if (next !== currentIndex) scrollToSection(sections[next].id, 100);
  } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
    const prev = Math.max(0, currentIndex - 1);
    if (prev !== currentIndex) scrollToSection(sections[prev].id, 100);
  }
});
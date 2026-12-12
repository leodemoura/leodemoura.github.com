// Group each slide's body separately from its heading and sources.
function prepareSlides() {
  // Keep the syntax tokens, without tactic states, diagnostics or interactive bindings.
  for (const code of document.querySelectorAll('code.hl.lean')) {
    code.classList.remove('r-stretch');
    code.querySelectorAll('.hover-info, .tactic-state, .tactic-toggle').forEach(el => el.remove());
    code.querySelectorAll('.has-info').forEach(el => el.replaceWith(...el.childNodes));
    code.querySelectorAll('[data-verso-hover]').forEach(el => el.removeAttribute('data-verso-hover'));
  }
  const topics = {
    intro: 'Lean',
    adoption: 'Lean adoption',
    software: 'Software verification',
    math: 'Mathematics',
    fro: 'Lean FRO',
    build: 'Lean FRO · Builds and elaboration',
    automation: 'Lean FRO · Proof automation',
    checking: 'Lean FRO · Proof checking',
    evaluation: 'Lean FRO · Kernel evaluation',
    backend: 'Lean FRO · Code generation',
  };
  const slides = document.querySelectorAll('.slides > section');
  slides.forEach((slide, i) => {
    const logo = document.createElement('img');
    logo.alt = 'Lean';
    logo.className = 'logo';
    if (slide.dataset.state === 'title') {
      logo.src = 'lean-logo-large.png';
      slide.prepend(logo);
      return;
    }
    if (slide.dataset.state === 'full-figure') return;
    logo.src = 'lean-logo-large.png';
    const header = document.createElement('div');
    header.className = 'slide-header';
    const topic = document.createElement('span');
    topic.textContent = topics[slide.dataset.state] || '';
    const page = document.createElement('span');
    page.className = 'folio';
    page.textContent = String(i + 1).padStart(2, '0') + ' / ' + slides.length;
    header.append(logo, topic, page);

    const body = document.createElement('div');
    body.className = 'slide-body';
    body.append(...slide.querySelectorAll(':scope > :not(h2, .slide-footer, aside)'));
    slide.querySelector('h2').after(body);
    slide.prepend(header);
  });
  // Start the original optimization history when the audience first sees it.
  Reveal.on('slidechanged', ({currentSlide}) => {
    const chart = currentSlide.querySelector('svg:has(animate)');
    if (chart) chart.setCurrentTime(0);
  });
}

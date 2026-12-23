const projects = {
  poster: {
    title: 'Leadership & Achievement (2024–2025)', kicker: 'LEADERSHIP & ACHIEVEMENT / 2024–2025', description: 'Selected achievements in marketing, leadership and case interviews.',
    images: [
      { src: 'assets/leadership-achievement/material-01.jpg', label: 'Top 3 Function Marketing - The Internship Race 2025 (FTU) | Simulated Case interview for final-year students' },
      { src: 'assets/leadership-achievement/material-02.jpg', label: 'Semi-Finalist – Road to Marketing On Air 2024 (NEU) | Proposed growth strategy for Baseus' },
      { src: 'assets/leadership-achievement/material-03.jpg', label: 'Top 60 - Marketing Hive 2025 (DAV) | Proposed a long-term marketing strategy for Logitech' }
    ]
  },
  cover: {
    title: 'Business Case (2024–2025)', kicker: 'BUSINESS CASE / 2024–2025', description: 'Hai case marketing được chia nhóm theo từng cuộc thi và năm thực hiện.',
    images: Array.from({ length: 15 }, (_, index) => {
      const page = String(index + 1).padStart(2, '0');
      const material = {
        src: `assets/business-case/material-${page}.jpg`,
        label: index === 0 ? 'Road to MOA 2024 · Baseus strategy proposal' : `Marketing Hive 2025 · Slide ${page}`
      };
      if (index === 0) material.group = {
        eyebrow: 'CASE 01 · PAGE 01',
        title: 'Semi-Finalist – Road to Marketing On Air 2024 (NEU)',
        detail: 'Proposed growth strategy for Baseus'
      };
      if (index === 1) material.group = {
        eyebrow: 'CASE 02 · PAGES 02–15',
        title: 'Top 60 - Marketing Hive 2025 (DAV)',
        detail: 'Proposed a long-term marketing strategy for Logitech'
      };
      return material;
    })
  },
  brand: {
    title: 'Marketing Experience (2024)', kicker: 'MARKETING EXPERIENCE / 2024', description: 'Tổng hợp chiến dịch, nội dung social, kết quả marketing và email marketing trong bộ materials.',
    images: [
      { src: 'assets/marketing-experience/material-01.jpg', label: 'Paid Advertising · Google Ads & Meta Ads' },
      { src: 'assets/marketing-experience/material-02.jpg', label: 'Partners I Collaborate With' },
      { src: 'assets/marketing-experience/material-03.jpg', label: 'Performance Marketing & Dashboards' },
      { src: 'assets/marketing-experience/material-04.jpg', label: 'Owned Media Management' },
      { src: 'assets/marketing-experience/material-05.jpg', label: 'Marketing Indicators · Season 3 & 4' },
      { src: 'assets/marketing-experience/material-06.jpg', label: 'Brand Identity · Heading for the Future' },
      { src: 'assets/marketing-experience/material-07.jpg', label: 'Designed Materials · Business Development' },
      { src: 'assets/marketing-experience/material-08.jpg', label: 'Designed Materials · Global Talent' },
      { src: 'assets/marketing-experience/material-09.jpg', label: 'Email Marketing' }
    ]
  },
  shopee: {
    title: 'Shopee Experience (2026)', kicker: 'SHOPEE EXPERIENCE / 2026', description: 'Tổng hợp dự án Shopee 2026: tự động hóa báo cáo, phân tích hiệu suất và cải tiến trải nghiệm landing page.',
    images: [
      { src: 'assets/shopee-experience/material-01.jpg', label: 'Cover · Shopee Work Sample 2026' },
      { src: 'assets/shopee-experience/material-02.jpg', label: 'Agenda · Project & Initiatives' },
      { src: 'assets/shopee-experience/material-03.jpg', label: 'Campaign Performance Dashboard' },
      { src: 'assets/shopee-experience/material-04.jpg', label: 'Automated Budget Request & Action Workflow' },
      { src: 'assets/shopee-experience/material-05.jpg', label: 'File Shortcut Download Automation' },
      { src: 'assets/shopee-experience/material-06.jpg', label: 'Agenda · Asset & Visibility' },
      { src: 'assets/shopee-experience/material-07.jpg', label: 'General Performance by Seller Segment & Cluster · 1' },
      { src: 'assets/shopee-experience/material-08.jpg', label: 'General Performance by Seller Segment & Cluster · 2' },
      { src: 'assets/shopee-experience/material-09.jpg', label: 'Initiatives Performance · Paid Ads' },
      { src: 'assets/shopee-experience/material-10.jpg', label: 'Agenda · Automated Report for Mall Seller' },
      { src: 'assets/shopee-experience/material-11.jpg', label: 'Revamp Automated Report for Mall Seller' },
      { src: 'assets/shopee-experience/material-12.jpg', label: 'Agenda · Program Priority Framework' },
      { src: 'assets/shopee-experience/material-13.jpg', label: 'Landing Page Revamp · Structure and Proposal' },
      { src: 'assets/shopee-experience/material-14.jpg', label: 'New Landing Page Illustration' },
      { src: 'assets/shopee-experience/material-15.jpg', label: 'Agenda · Program Priority Framework' },
      { src: 'assets/shopee-experience/material-16.jpg', label: 'Closing · Thank You' }
    ]
  },
  campaign: {
    title: 'Aptitude Platform (2026)', kicker: 'APTITUDE PLATFORM / 2026', description: 'Thiết kế và trải nghiệm Aptitude Platform: thư viện bài luyện, màn hình làm bài và dashboard theo dõi tiến độ.',
    reference: 'https://aptitude-practice-lac.vercel.app/',
    images: [
      { src: 'assets/aptitude-platform/material-01.jpg', label: 'Practice Library · Aptitude Platform' },
      { src: 'assets/aptitude-platform/material-02.jpg', label: 'Deductive Reasoning · Practice Sets' },
      { src: 'assets/aptitude-platform/material-03.jpg', label: 'Practice Test · Quick Tips' },
      { src: 'assets/aptitude-platform/material-04.jpg', label: 'Timed Test · Question and Answer Layout' },
      { src: 'assets/aptitude-platform/material-05.jpg', label: 'Test Review · Answers and Solutions' },
      { src: 'assets/aptitude-platform/material-06.jpg', label: 'Progress Dashboard · Practice Overview' }
    ]
  }
};

const modal = document.querySelector('.project-modal');
const title = document.querySelector('#modal-title');
const kicker = document.querySelector('#modal-kicker');
const description = document.querySelector('#modal-description');
const referenceLink = document.querySelector('#modal-reference');
const gallery = document.querySelector('#modal-gallery');
const count = document.querySelector('#modal-count');
const closeButton = document.querySelector('.modal-close');

document.querySelectorAll('.folder-card').forEach((folder) => {
  folder.addEventListener('click', () => {
    const project = projects[folder.dataset.project];
    if (!project) return;

    title.textContent = project.title;
    kicker.textContent = project.kicker;
    description.textContent = project.description;
    modal.dataset.project = folder.dataset.project;
    referenceLink.hidden = !project.reference;
    if (project.reference) referenceLink.href = project.reference;
    gallery.dataset.project = folder.dataset.project;
    const materialCount = project.images?.length ?? project.works.length;
    count.textContent = `${String(materialCount).padStart(2, '0')} MATERIALS`;
    gallery.replaceChildren(...(project.images
      ? project.images.flatMap((material, index) => {
          const entries = [];
          if (material.group) {
            const groupHeading = document.createElement('section');
            groupHeading.className = 'material-group-heading';
            groupHeading.setAttribute('aria-label', material.group.title);
            const groupEyebrow = document.createElement('p');
            groupEyebrow.className = 'material-group-eyebrow';
            groupEyebrow.textContent = material.group.eyebrow;
            const groupTitle = document.createElement('h3');
            groupTitle.textContent = material.group.title;
            const groupDetail = document.createElement('p');
            groupDetail.className = 'material-group-detail';
            groupDetail.textContent = material.group.detail;
            groupHeading.append(groupEyebrow, groupTitle, groupDetail);
            entries.push(groupHeading);
          }
          const item = document.createElement('figure');
          item.className = 'gallery-item material-slide';
          item.setAttribute('aria-label', `${project.title}, ${material.label}`);

          const image = document.createElement('img');
          image.className = 'material-image';
          image.src = material.src;
          image.alt = material.label;
          image.loading = 'lazy';

          const caption = document.createElement('figcaption');
          caption.textContent = material.label;
          const number = document.createElement('span');
          number.textContent = String(index + 1).padStart(2, '0');
          item.append(image, caption, number);
          entries.push(item);
          return entries;
        })
      : project.works.map(([lineOne, lineTwo], index) => {
      const item = document.createElement('article');
      item.className = 'gallery-item';
      item.setAttribute('aria-label', `${project.title}, thiết kế ${index + 1}`);

      const artwork = document.createElement('div');
      artwork.className = 'gallery-art';
      const label = document.createElement('small');
      label.textContent = `STUDIO MINH / 0${index + 1}`;
      const headline = document.createElement('b');
      headline.append(lineOne, document.createElement('br'), lineTwo);
      const footer = document.createElement('em');
      footer.textContent = project.title.toUpperCase();
      artwork.append(label, headline, footer);

      const number = document.createElement('span');
      number.textContent = String(index + 1).padStart(2, '0');
      item.append(artwork, number);
      return item;
      })));
    modal.showModal();
    closeButton.focus();
  });
});

closeButton.addEventListener('click', () => modal.close());
modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});

// Seamless, scroll-independent logo carousel.
(() => {
  const track = document.querySelector('.tools-track');
  if (!track) return;
  const originals = [...track.children];
  originals.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('img').forEach((img) => img.alt = '');
    track.append(clone);
  });
})();
document.querySelector('[data-show-folders]')?.addEventListener('click', () => {
  const showcase = document.querySelector('.folder-showcase');
  if (!showcase) return;
  showcase.classList.remove('show-all');
  requestAnimationFrame(() => showcase.classList.add('show-all'));
  window.setTimeout(() => showcase.classList.remove('show-all'), 300);
});

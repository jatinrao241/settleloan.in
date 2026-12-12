window.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.gallery');
  const fullscreen = document.querySelector('.fullscreen');
  const fullscreenImg = document.querySelector('.fullscreen img');
  const bullets = document.querySelector('.bullets');
  const navLeft = document.querySelector('.nav-left');
  const navRight = document.querySelector('.nav-right');

  let currentImages = [], currentIndex = 0;

  galleryData.forEach(post => {
    const card = document.createElement('div');
    card.className = 'card';

    const wrapper = document.createElement('div');
    wrapper.className = 'image-wrapper';

    const firstImage = document.createElement('img');
    firstImage.src = post.images[0].src;
    wrapper.appendChild(firstImage);

    const btnSection = document.createElement('div');
    btnSection.className = 'buttons-section';

    const btnContainer = document.createElement('div');
    btnContainer.className = 'buttons';
    btnSection.appendChild(btnContainer);

    const fbBtn = document.createElement('button');
    fbBtn.textContent = 'Open in Facebook';
    fbBtn.onclick = () => window.open(post.images[0].link, '_blank');

    const igBtn = document.createElement('button');
    igBtn.textContent = 'Open in Instagram';
    igBtn.onclick = () => window.open(post.images[0].insta, '_blank');

    const viewBtn = document.createElement('button');
    viewBtn.textContent = 'View Fullscreen';
    viewBtn.onclick = () => openFullscreen(post.images);

    btnContainer.append(fbBtn, igBtn, viewBtn);
    btnSection.appendChild(btnContainer);
    wrapper.appendChild(btnSection);
    card.appendChild(wrapper);

    const caption = document.createElement('div');
    caption.className = 'caption';

    const shortText = post.caption.slice(0, 80);
    caption.innerHTML = `<span>${shortText}...</span> <button class="read-more">Read More</button>`;

    caption.querySelector('.read-more').onclick = () => {
      window.open(post.images[0].insta, '_blank');
    };

    card.appendChild(caption);
    container.appendChild(card);
  });

  function openFullscreen(images) {
    fullscreen.style.display = 'flex';
    currentImages = images;
    currentIndex = 0;
    updateFullscreen();
  }

  function updateFullscreen() {
    fullscreenImg.src = currentImages[currentIndex].src;

    // Hide nav if only one image
    const nav = document.querySelector('.fullscreen .nav');
    if (currentImages.length <= 1) {
        nav.style.display = 'none';
    } else {
        nav.style.display = 'flex';
    }

    bullets.innerHTML = '';
    currentImages.forEach((img, index) => {
        const dot = document.createElement('span');
        dot.className = index === currentIndex ? 'active' : '';
        dot.onclick = () => {
        currentIndex = index;
        updateFullscreen();
        };
        bullets.appendChild(dot);
    });
    }

  navLeft.onclick = () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateFullscreen();
    }
  };

  navRight.onclick = () => {
    if (currentIndex < currentImages.length - 1) {
      currentIndex++;
      updateFullscreen();
    }
  };

  document.querySelector('.close-btn').onclick = () => {
    fullscreen.style.display = 'none';
  };
});

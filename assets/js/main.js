  document.addEventListener('DOMContentLoaded', () => {
      const container = document.getElementById('masonry');
      const tpl = document.getElementById('masonry-template');
      for (let i = 0; i < 50; i++) {
          const w = 300 + Math.floor(Math.random() * 200);
          const h = 300 + Math.floor(Math.random() * 300);
          const clone = tpl.content.cloneNode(true);
          clone.querySelector('img').src = `https://picsum.photos/${w}/${h}?random=${i}`;
          container.appendChild(clone);
      }
      imagesLoaded(container, () => new Masonry(container, {
          itemSelector: '.masonry-item',
          columnWidth: '.masonry-item',
          percentPosition: true,
          gutter: 11
      }));
  });

  // open/close logic
  document.addEventListener('click', e => {
      const btn = e.target.closest('.arrow-btn');
      const panel = e.target.closest('.share-panel');

      if (btn) {
          e.stopPropagation();
          const card = btn.closest('.masonry-item');
          const sp = card.querySelector('.share-panel');
          document.querySelectorAll('.share-panel').forEach(p => {
              if (p !== sp) p.classList.remove('show')
          });
          sp.classList.toggle('show');
          return;
      }

      // keep panel open if clicking inside panel or its search box
      if (panel) {
          return;
      }

      // clicking a card closes panels
      if (e.target.closest('.masonry-item')) {
          document.querySelectorAll('.share-panel').forEach(p => p.classList.remove('show'));
          return;
      }

      // outside anywhere closes too
      document.querySelectorAll('.share-panel').forEach(p => p.classList.remove('show'));
  });

  // live filter for each share panel
  document.addEventListener('input', e => {
      if (!e.target.classList.contains('share-filter')) return;
      const val = e.target.value.toLowerCase();
      const list = e.target.closest('.share-panel').querySelectorAll('.share-list a');
      list.forEach(a => {
          const text = a.innerText.toLowerCase();
          a.style.display = text.includes(val) ? '' : 'none';
      });
  });

  document.addEventListener('DOMContentLoaded', () => {
      const profileMenu = document.getElementById('profileMenu');
      const profileDropdown = document.getElementById('profileDropdown');

      profileMenu.addEventListener('click', e => {
          e.stopPropagation();
          profileDropdown.classList.toggle('hidden');
      });

      document.addEventListener('click', () => {
          profileDropdown.classList.add('hidden');
      });
  });

  const publicBtn = document.getElementById('publicBtn');
  const privateBtn = document.getElementById('privateBtn');

  function setActive(activeBtn, inactiveBtn) {
      // Active button
      activeBtn.classList.add('bg-black', 'text-white');
      activeBtn.classList.remove('bg-white', 'text-black');

      // Inactive button
      inactiveBtn.classList.add('bg-white', 'text-black');
      inactiveBtn.classList.remove('bg-black', 'text-white');
  }

  // Initial state (Public active)
  setActive(publicBtn, privateBtn);

  publicBtn.addEventListener('click', () => setActive(publicBtn, privateBtn));
  privateBtn.addEventListener('click', () => setActive(privateBtn, publicBtn));

  const input = document.getElementById("upload");
  const previewContainer = document.getElementById("preview-container");

  input.addEventListener("change", () => {
      const files = Array.from(input.files);
      if (files.length === 0) return;

      files.forEach((file) => {
          const reader = new FileReader();
          reader.onload = (e) => {
              // Create image card
              const imgWrapper = document.createElement("div");
              imgWrapper.className = "img-card relative w-24 h-24 rounded-md overflow-hidden border border-gray-300";

              const img = document.createElement("img");
              img.src = e.target.result;
              img.className = "w-full h-full object-cover";

              const delBtn = document.createElement("button");
              delBtn.innerHTML = `<i class=" bi bi-x "></i>`;
              delBtn.className =
                  "absolute top-1 right-1 bg-black bg-opacity-60 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600";

              // Delete functionality
              delBtn.addEventListener("click", () => {
                  imgWrapper.remove();
              });

              imgWrapper.appendChild(img);
              imgWrapper.appendChild(delBtn);
              previewContainer.appendChild(imgWrapper);
          };
          reader.readAsDataURL(file);
      });

      // Reset input so same file can be re-uploaded
      input.value = "";
  });


  // ===== Dropdown =====
  const dropdownBtn = document.getElementById('dropdownBtn');
  const dropdownList = document.getElementById('dropdownList');
  const selectedOption = document.getElementById('selectedOption');
  const dropdownOptions = dropdownList.querySelectorAll('div:not(#openModalBtn)');

  dropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdownList.classList.toggle('hidden');
  });

  // Select option
  dropdownOptions.forEach(option => {
      option.addEventListener('click', () => {
          selectedOption.textContent = option.textContent;
          dropdownList.classList.add('hidden');
      });
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
      if (!dropdownBtn.contains(e.target) && !dropdownList.contains(e.target)) {
          dropdownList.classList.add('hidden');
      }
  });

  // ===== Modal =====
  const modal = document.getElementById('modal');
  const openModalBtn = document.getElementById('openModalBtn');
  const closeModal = document.getElementById('closeModal');

  openModalBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // prevent dropdown from closing
      modal.classList.remove('hidden');
  });

  closeModal.addEventListener('click', () => modal.classList.add('hidden'));

  // Close modal when clicking outside
  window.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
  });


  
(function(){
  const input = document.querySelector('[data-search-input]');
  const clearBtn = document.querySelector('[data-search-clear]');
  const items = Array.from(document.querySelectorAll('[data-search-item]'));

  if(!input || items.length === 0) return;

  function norm(s){
    return (s || "")
      .toString()
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "");
  }

  function run(){
    const q = norm(input.value).trim();
    items.forEach(el => {
      const hay = norm(el.getAttribute('data-search-haystack') || el.textContent);
      const ok = q === "" || hay.includes(q);
      el.style.display = ok ? "" : "none";
    });
  }

  input.addEventListener('input', run);
  if(clearBtn){
    clearBtn.addEventListener('click', () => { input.value = ""; run(); input.focus(); });
  }
  run();
})();

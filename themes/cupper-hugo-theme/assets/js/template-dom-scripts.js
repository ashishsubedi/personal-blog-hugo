/* Expandable sections */
(function () {
  function toggle (button, target) {
    var expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', !expanded);
    target.hidden = !target.hidden;
  }

  var expanders = document.querySelectorAll('[data-expands]');

  Array.prototype.forEach.call(expanders, function (expander) {
    var target = document.getElementById(expander.getAttribute('data-expands'));

    expander.addEventListener('click', function () {
      toggle(expander, target);
    })
  })
}());

/* Menu button */
(function () {
  var button = document.getElementById('menu-button');
  if (button) {
    var menu = document.getElementById('patterns-list');
    button.addEventListener('click', function() {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
    })
  }
}());

/* Persist navigation scroll point */
(function () {
  window.onbeforeunload = function () {
    var patternsNav = document.getElementById('patterns-nav');
    if (patternsNav) {
      var scrollPoint = patternsNav.scrollTop;
      localStorage.setItem('scrollPoint', scrollPoint);
    }
  }

  window.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('patterns-nav')) {
      if (window.location.href.indexOf('patterns/') !== -1) {
        document.getElementById('patterns-nav').scrollTop = parseInt(localStorage.getItem('scrollPoint'));
      } else {
        document.getElementById('patterns-nav').scrollTop = 0;
      }
    }
  })
}());

{{ if not .Site.Params.hideHeaderLinks }}
  /* Add "link here" links to <h2> headings */
  (function () {
    var headings = document.querySelectorAll('h2, h3, h4, h5, h6');

    Array.prototype.forEach.call(headings, function (heading) {
      var id = heading.getAttribute('id');

      if (id) {
        var newHeading = heading.cloneNode(true);
        newHeading.setAttribute('tabindex', '-1');

        var container = document.createElement('div');
        container.setAttribute('class', 'h2-container');
        container.appendChild(newHeading);

        heading.parentNode.insertBefore(container, heading);

        var link = document.createElement('a');
        link.setAttribute('href', '#' + id);
        link.innerHTML = '<svg aria-hidden="true" class="link-icon" viewBox="0 0 50 50" focusable="false"> <use href="#link"></use> </svg>';

        container.appendChild(link);

        heading.parentNode.removeChild(heading);
      }
    })
  }());
{{ end }}

/* Enable scrolling by keyboard of code samples */
(function () {
  var codeBlocks = document.querySelectorAll('pre, .code-annotated');

  Array.prototype.forEach.call(codeBlocks, function (block) {
    if (block.querySelector('code')) {
      block.setAttribute('role', 'region');
      block.setAttribute('aria-label', 'code sample');
      if (block.scrollWidth > block.clientWidth) {
        block.setAttribute('tabindex', '0');
      }
    }
  });
}());

/* Switch and persist theme */
(function () {
  var checkbox = document.getElementById('themer');

  function persistTheme(val) {
    localStorage.setItem('darkTheme', val);
  }

  function applyDarkTheme() {
    var darkTheme = document.getElementById('darkTheme');
    darkTheme.disabled = false;
  }

  function clearDarkTheme() {
    var darkTheme = document.getElementById('darkTheme');
    darkTheme.disabled = true;
  }

  function defaultDarkTheme() {
{{- with .Site.Params.defaultDarkTheme }}
    if (localStorage.getItem('darkTheme') == null) {
      persistTheme('true');
      checkbox.checked = true;
    }
{{- else }}
    if (localStorage.getItem('darkTheme') == null) {
      persistTheme('false');
      checkbox.checked = false;
    }
{{ end }}
  }

  checkbox.addEventListener('change', function () {
    defaultDarkTheme();
    if (this.checked) {
      applyDarkTheme();
      persistTheme('true');
    } else {
      clearDarkTheme();
      persistTheme('false');
    }
  });

  function showTheme() {
    if (localStorage.getItem('darkTheme') === 'true') {
      applyDarkTheme();
      checkbox.checked = true;
    } else {
      clearDarkTheme();
      checkbox.checked = false;
    }
  }

  function showContent() {
    document.body.style.visibility = 'visible';
    document.body.style.opacity = 1;
  }

  window.addEventListener('DOMContentLoaded', function () {
    defaultDarkTheme();
    showTheme();
    showContent();
  });

}());

/* Responsive Table of Contents: open in right rail on desktop (>= 80em), collapsed inline on narrow screens */
(function () {
  var tocs = document.querySelectorAll('details.toc-collapsible');
  if (!tocs.length) return;
  if (window.matchMedia) {
    var mq = window.matchMedia('(min-width: 80em)');
    function syncToc(e) {
      Array.prototype.forEach.call(tocs, function (toc) {
        toc.open = e.matches;
      });
    }
    syncToc(mq);
    if (mq.addEventListener) {
      mq.addEventListener('change', syncToc);
    } else if (mq.addListener) {
      mq.addListener(syncToc);
    }
  }

  /* Scroll-spy active heading highlight */
  var tocLinks = document.querySelectorAll('.toc-collapsible nav a[href^="#"]');
  if (!tocLinks.length || !('IntersectionObserver' in window)) return;
  var linkMap = {};
  var headings = [];
  Array.prototype.forEach.call(tocLinks, function (link) {
    var id = decodeURIComponent(link.getAttribute('href').slice(1));
    var heading = document.getElementById(id);
    if (heading) {
      linkMap[id] = link;
      headings.push(heading);
    }
  });
  if (!headings.length) return;

  function setActive(id) {
    Array.prototype.forEach.call(tocLinks, function (l) {
      l.classList.remove('toc-active');
    });
    if (linkMap[id]) {
      linkMap[id].classList.add('toc-active');
    }
  }

  setActive(headings[0].id);
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        setActive(entry.target.id);
      }
    });
  }, { rootMargin: '0px 0px -75% 0px', threshold: 0 });

  headings.forEach(function (h) { observer.observe(h); });
}());

/* Copy button for code blocks */
(function () {
  if (!navigator.clipboard) return;
  var codeNodes = document.querySelectorAll('main pre > code');
  Array.prototype.forEach.call(codeNodes, function (codeEl) {
    var pre = codeEl.parentNode;
    if (!pre || !pre.parentNode || pre.parentNode.classList.contains('code-block-wrapper')) {
      return;
    }
    var wrapper = document.createElement('div');
    wrapper.className = 'code-block-wrapper';
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy-btn';
    btn.setAttribute('aria-label', 'Copy code');
    btn.textContent = 'Copy';
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(codeEl.innerText).then(function () {
        btn.textContent = 'Copied!';
        setTimeout(function () {
          btn.textContent = 'Copy';
        }, 1500);
      });
    });
    wrapper.appendChild(btn);
  });
}());

/* Click-to-zoom lightbox for blog figures using native <dialog closedby="any"> */
(function () {
  var imgs = document.querySelectorAll('.blog-content img');
  if (!imgs.length || typeof HTMLDialogElement === 'undefined') return;

  var dialog = document.createElement('dialog');
  dialog.className = 'img-lightbox';
  dialog.setAttribute('closedby', 'any');
  dialog.setAttribute('aria-label', 'Zoomed figure');

  var bar = document.createElement('div');
  bar.className = 'img-lightbox-bar';

  var caption = document.createElement('span');
  caption.className = 'img-lightbox-caption';

  var closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'img-lightbox-close';
  closeBtn.setAttribute('aria-label', 'Close zoomed image');
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', function () {
    dialog.close();
  });

  bar.appendChild(caption);
  bar.appendChild(closeBtn);

  var zoomedImg = document.createElement('img');
  zoomedImg.addEventListener('click', function () {
    dialog.close();
  });

  dialog.appendChild(bar);
  dialog.appendChild(zoomedImg);
  document.body.appendChild(dialog);

  /* Light-dismiss fallback for browsers without <dialog closedby> (e.g. Safari) */
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', function (event) {
      if (event.target !== dialog) return;
      var rect = dialog.getBoundingClientRect();
      var inside = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (!inside) {
        dialog.close();
      }
    });
  }

  function openLightbox(img) {
    zoomedImg.src = img.currentSrc || img.src;
    zoomedImg.alt = img.alt || '';
    caption.textContent = img.alt || 'Click image or press Esc to close';
    dialog.showModal();
  }

  Array.prototype.forEach.call(imgs, function (img) {
    if (img.closest('a')) return;
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', img.alt ? 'Zoom image: ' + img.alt : 'Zoom image');
    img.addEventListener('click', function () {
      openLightbox(img);
    });
    img.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(img);
      }
    });
  });
}());

/* Shared header, appearance and contact footer. Load before main.js binds the menu. */
(function ($) {
  "use strict";

  const home = $("body").hasClass("home");
  const portfolio = $("body").hasClass("portfolio") ? "" : "/portfolio/";

  // Keep links to sections of the original single-page site working.
  if (home && /^#(about|resume|experience|education|portfolio|blog|contact)$/.test(location.hash)) {
    location.replace(location.hash === "#blog" ? "/blog/" : portfolio + location.hash);
    return;
  }

  $("header").html(`
    <div class="row">
      <div class="top-bar">
        <button type="button" class="menu-toggle" aria-controls="main-nav-wrap" aria-expanded="false">
          <span>Menu</span>
        </button>
        <div class="logo"><a href="/">Stanley Okonkwo</a></div>
        <nav id="main-nav-wrap" aria-label="Site">
          <ul class="main-navigation">
            <li><a href="/" data-page="home">Home</a></li>
            <li class="portfolio-link">
              <a href="/portfolio/" data-page="portfolio">Portfolio</a>
              <details class="portfolio-menu">
                <summary aria-label="Portfolio sections"></summary>
                <a href="${portfolio || '#top'}">Get to Know Me</a>
                <a href="${portfolio}#experience">Work Experience</a>
                <a href="${portfolio}#education">Education</a>
                <a href="${portfolio}#portfolio">Projects</a>
              </details>
            </li>
            <li><a href="/blog/" data-page="blog">Blog</a></li>
            <li><a href="/interests/" data-page="interests">Interests</a></li>
            <li><a href="/ml/handbook.html" data-page="ml">Learning</a></li>
            <li><a href="${home ? portfolio : ''}#contact" data-page="contact">Contact Me</a></li>
          </ul>
        </nav>
      </div>
    </div>`);

  // The side menu is the single source for the previous and next links.
  const pages = $(".main-navigation a[data-page]").get();
  const current = pages.findIndex(link => document.body.classList.contains(link.dataset.page));
  if (current >= 0) {
    $(pages[current]).attr("aria-current", "page").closest("li").addClass("current");
  }

  function pageLink(link, rel) {
    const back = rel === "prev";
    const href = link.getAttribute("href");
    return `
      <a rel="${rel}" href="${href}" class="${href === '#contact' ? 'smoothscroll' : ''}">
        <span><span class="blog-post-meta">${back ? "Previous" : "Next"}</span>${link.textContent}</span>
        <i class="fa fa-long-arrow-${back ? 'left' : 'right'}" aria-hidden="true"></i>
      </a>`;
  }

  if (current > 0 && current < pages.length - 1) {
    $("footer").before(`
      <nav id="continue" class="continue section-links" aria-label="Previous and next pages">
        ${pageLink(pages[current - 1], "prev")}
        ${pageLink(pages[current + 1], "next")}
      </nav>`);
  }

  // One switch. Its position and icon both indicate the active theme.
  const theme = $(`
    <label class="theme">
      <input type="checkbox" role="switch" aria-label="Dark mode">
      <span aria-hidden="true">
        <i class="fa fa-sun-o"></i>
        <i class="fa fa-moon-o"></i>
      </span>
    </label>`);
  if (home) {
    $("<li>").append(theme).appendTo(".main-navigation");
  } else {
    theme.appendTo("header");
  }

  const toggle = theme.find("input");
  function setMode(dark) {
    document.documentElement.dataset.mode = dark ? "dark" : "light";
    toggle.prop("checked", dark);
  }
  function restoreMode() {
    try {
      setMode(localStorage.getItem("stanley.theme") === "dark");
    } catch {
      setMode(toggle.prop("checked"));
    }
  }
  restoreMode();
  $(window).on("pageshow", restoreMode);
  toggle.on("change", function () {
    setMode(this.checked);
    try {
      localStorage.setItem("stanley.theme", document.documentElement.dataset.mode);
    } catch {
      // The switch still works when storage is disabled.
    }
  });

  // Blog and Interests share the same topic filters, including browser history.
  const filters = $(".tabs [data-category]");
  if (filters.length) {
    const topicKey = (button) => button.dataset.category.split(" ")[0].toLowerCase();
    function filterByTopic() {
      // Contact and Back to top change the hash without changing the topic.
      let hash = location.hash.slice(1);
      if (hash === "life") hash = "random"; // Preserve existing blog bookmarks.
      const section = document.getElementById(hash);
      if (section && section.matches("[data-topic] details")) {
        section.open = true;
        hash = section.closest("[data-topic]").dataset.topic.toLowerCase();
      }
      const selected = filters.filter('[aria-pressed="true"]')[0];
      const current = filters.get().find(button => topicKey(button) === hash)
        || (hash ? selected : filters[0]);
      const topic = current.dataset.category;
      filters.attr("aria-pressed", "false");
      $(current).attr("aria-pressed", "true");
      $("[data-topic]").each(function () {
        this.hidden = this.dataset.topic !== topic && (topic !== "All" || this.id === "life");
      });
    }
    filters.on("click", function () {
      location.hash = topicKey(this);
    });
    $(window).on("hashchange", filterByTopic);
    $("#blog-posts").on("articlesloaded", filterByTopic);
    filterByTopic();
  }

  // The portrait and footer share one set of links.
  const socials = `
    <li><a href="https://www.linkedin.com/in/chemicalstan/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i class="fa fa-linkedin" aria-hidden="true"></i></a></li>
    <li><a href="https://github.com/chemicalstan" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i class="fa fa-github" aria-hidden="true"></i></a></li>
    <li><a href="mailto:ebuka.eth@gmail.com" aria-label="Email"><i class="fa fa-envelope" aria-hidden="true"></i></a></li>
    <li><a href="https://medium.com/@chemicalstan15" target="_blank" rel="noopener noreferrer" aria-label="Medium" title="Read my writing on Medium"><i class="fa fa-book" aria-hidden="true"></i></a></li>
    <li><a href="https://x.com/chemicalstan" target="_blank" rel="noopener noreferrer" aria-label="X"><span class="social-icon x" aria-hidden="true"></span></a></li>
    <li><a href="https://instagram.com/0xstnly" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fa fa-instagram" aria-hidden="true"></i></a></li>`;
  $(".intro-social").html(socials);
  $("footer").html(`
      <section id="contact">
        <div class="row section-intro">
          <div class="col-twelve">
            <h5>Contact</h5>
            <h2 class="h01">I'd Love To Hear From You.</h2>
            <p class="lead">Feel free to interact with me on any of the platforms provided below.</p>
          </div>
        </div>

        <div class="row contact-info">
          <div class="col-six tab-full">
            <div class="icon">
              <i class="icon-pin" aria-hidden="true"></i>
            </div>

            <h5>Where to find me</h5>

            <p>Paris, France.</p>
          </div>

          <div class="col-six tab-full collapse">
            <div class="icon">
              <i class="icon-mail" aria-hidden="true"></i>
            </div>

            <h5>Email Me At</h5>

            <p><a href="mailto:ebuka.eth@gmail.com">ebuka.eth@gmail.com</a></p>
          </div>
        </div>

      </section>

      <div class="row">
        <div class="col-five tab-full pull-right social">
          <ul class="footer-social">${socials}</ul>
        </div>
        <div class="col-seven tab-full copyright">
          <span>© Copyright ${new Date().getFullYear()}</span>
          <span>Chemical Stan</span>
          <span class="motto">EXTREME OWNERSHIP</span>
        </div>
        <div id="go-top">
          <a class="smoothscroll" href="#top" aria-label="Back to top"><i class="fa fa-long-arrow-up" aria-hidden="true"></i></a>
        </div>
      </div>`);

  // Match Safari's page background to the shared footer as it comes into view.
  const copyright = document.querySelector("footer .copyright");
  if (copyright && "IntersectionObserver" in window) {
    const tint = new IntersectionObserver(([entry]) => {
      document.documentElement.classList.toggle("at-footer", entry.isIntersecting);
    });
    tint.observe(copyright);
  }

  // Only a new, outward pull at a page edge can follow a menu link.
  if (current >= 0 && navigator.maxTouchPoints && "IntersectionObserver" in window) {
    enableEdgePull(pages[current - 1], pages[current + 1]);
  }

  function enableEdgePull(previous, next) {
    const minDuration = 500; // A quick flick should never change pages.
    const cue = $('<div class="edge-pull blog-post-meta" aria-hidden="true"></div>').appendTo("body");
    const top = $("#about > .row, .sheet");
    const bottom = $(home ? ".intro-content, .intro-social" : "#contact > .row, footer .copyright, footer .social");
    top.add(bottom).addClass("pull-content");
    let drag;

    function reset() {
      if (!drag) return;
      clearTimeout(drag.timer);
      drag.content?.removeClass("pulling").css("--pull", "");
      drag = null;
      cue.removeClass("above below").css("--progress", "");
    }

    function atEdge(target) {
      if (!target) return false;
      if (target === previous) return window.scrollY <= 1;
      // Contact is already visible at the end of Learning and on direct Contact visits.
      return target.dataset.page !== "contact" && location.hash !== "#contact"
        && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
    }

    function begin(event) {
      reset();
      if (event.touches.length !== 1 || window.visualViewport?.scale > 1) return;
      if (event.target.closest("header, a, button, input, textarea, select, summary, pre, .theme, #preloader")) return;
      if (document.querySelector(".menu-open, .mfp-wrap, dialog[open]") || window.getSelection()?.isCollapsed === false) return;
      if (!atEdge(previous) && !atEdge(next)) return;

      // Measure once. Mobile browser controls can resize the viewport during a drag.
      const touch = event.touches[0];
      drag = {
        x: touch.screenX, y: touch.screenY,
        threshold: Math.min(320, Math.max(144, window.innerHeight * 0.36))
      };
    }

    function updateCue() {
      const arrow = drag.link === previous ? "↑ " : "↓ ";
      const action = !drag.full ? "Pull" : drag.deliberate ? "Release" : "Hold";
      cue.text(arrow + action + " for " + drag.link.textContent);
    }

    function move(event) {
      if (!drag) return;
      if (!event.cancelable || event.touches.length !== 1) return reset();
      const touch = event.touches[0];
      const dy = touch.screenY - drag.y;
      const target = dy > 0 ? previous : next;
      const distance = Math.abs(dy);
      if (distance <= Math.abs(touch.screenX - drag.x)) return reset();
      if (drag.link ? drag.link !== target : !atEdge(target)) return reset();

      event.preventDefault();
      if (!drag.link) {
        drag.link = target;
        const above = target === previous;
        drag.content = above ? top : bottom;
        // A second pull can catch the first one on its way back.
        const translate = drag.content.css("translate") || "none";
        drag.from = parseFloat(translate.split(" ")[1]) || 0;
        drag.content.addClass("pulling");
        cue.addClass(above ? "above" : "below");
        drag.timer = setTimeout(() => {
          drag.deliberate = true;
          if (drag.full) updateCue();
        }, minDuration);
      }

      // Track the finger directly, with more resistance towards the end.
      const stretch = distance / (210 + distance);
      const offset = drag.from + (Math.sign(dy) * 144 - drag.from) * stretch;
      drag.content.css("--pull", "0 " + offset + "px");
      cue.css("--progress", Math.min(1, distance / drag.threshold));
      const full = distance >= drag.threshold;
      if (drag.full !== full) {
        drag.full = full;
        updateCue();
      }
    }

    function release(event) {
      if (!drag?.full || !drag.deliberate || !atEdge(drag.link)) return reset();
      const dy = event.changedTouches[0].screenY - drag.y;
      if ((drag.link === previous ? dy : -dy) < drag.threshold) return reset();
      // Only a release navigates. Leave the content in place until pagehide.
      drag.link.click();
    }

    // Safari needs the move listener before touchstart. Detach it while reading
    // the middle of a page so ordinary scrolling never waits for this handler.
    const visible = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      if (visible.size) {
        document.addEventListener("touchstart", begin, { passive: true });
        document.addEventListener("touchmove", move, { passive: false });
      } else {
        document.removeEventListener("touchstart", begin);
        document.removeEventListener("touchmove", move);
        reset();
      }
    });
    document.querySelectorAll("#intro, #about, .sheet > .section-intro, footer")
      .forEach(region => observer.observe(region));
    document.addEventListener("touchend", release, { passive: true });
    $(document).on("touchcancel visibilitychange", reset);
    $(window).on("pagehide", reset);
  }
})(jQuery);

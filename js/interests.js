/* Only the Interests page needs the catalogue and PSN controls. */
(function ($) {
  "use strict";

  $(".cover[data-rating]").each(function () {
    const score = Number(this.dataset.rating);
    const stars = $('<span class="overlay" role="img"></span>')
      .attr("aria-label", `My rating, ${score} out of 5 stars`);

    for (let position = 1; position <= 5; position++) {
      let icon = "fa-star-o";
      if (score >= position) icon = "fa-star";
      else if (score === position - 0.5) icon = "fa-star-half-o";
      stars.append(`<i class="fa ${icon}" aria-hidden="true"></i>`);
    }
    stars.appendTo(this);
  });

  // Reuse the film cards so each link, cover and rating has one source.
  $("#catalogue [data-favorite]").clone().appendTo("#favorites .covers");

  // Closing a tall row above the new selection can move it behind the fixed header.
  $('details[name="screen"]').on("toggle", function () {
    if (this.open && this.getBoundingClientRect().top < $(".top-bar").outerHeight()) {
      $(".tabs")[0].scrollIntoView();
    }
  });

  // Show a few covers beside each closed list, except where the PSN button sits.
  $(".reading details").not(".psn + details").each(function () {
    const covers = $(this).find(".cover img").slice(0, 3);
    if (covers.length) {
      const preview = $('<span class="cover-preview" aria-hidden="true"></span>');
      preview.append(covers.clone()).appendTo($(this).find("summary"));
    }
  });

  const status = $(".psn [role=status]");
  let resetStatus;
  $(".psn button").on("click", async function () {
    const id = this.querySelector("span");
    clearTimeout(resetStatus);
    try {
      await navigator.clipboard.writeText(id.textContent);
      status.text("Copied");
    } catch {
      // Let the visitor copy the selected ID if clipboard access is blocked.
      window.getSelection().selectAllChildren(id);
      status.text("ID selected. Copy it manually.");
    }
    resetStatus = setTimeout(() => status.empty(), 3000);
  });
})(jQuery);

// R112 photo viewer: rencontre-helene-varenne.html and club-premiers-romans.html.
const photos = Array.from(document.querySelectorAll(
  "main > article > figure img, main > article > section[aria-labelledby^='images-'] img"
));

if (photos.length) {
  const dialog = document.createElement("dialog");
  dialog.className = "photo-viewer";
  dialog.setAttribute("aria-label", "Photo agrandie");
  dialog.innerHTML = `
    <div class="photo-viewer__controls">
      <button class="photo-viewer__button photo-viewer__close" type="button" data-photo-close aria-label="Fermer la photo">×</button>
    </div>
    <figure class="photo-viewer__figure">
      <img class="photo-viewer__image" alt="">
      <figcaption class="photo-viewer__caption" data-photo-caption></figcaption>
    </figure>
    <div class="photo-viewer__navigation">
      <button class="photo-viewer__button" type="button" data-photo-previous>← Précédente</button>
      <button class="photo-viewer__button" type="button" data-photo-next>Suivante →</button>
      <p class="photo-viewer__status" data-photo-status aria-live="polite"></p>
    </div>
  `;
  document.body.append(dialog);

  const enlargedImage = dialog.querySelector(".photo-viewer__image");
  const caption = dialog.querySelector("[data-photo-caption]");
  const status = dialog.querySelector("[data-photo-status]");
  const previousButton = dialog.querySelector("[data-photo-previous]");
  const nextButton = dialog.querySelector("[data-photo-next]");
  const closeButton = dialog.querySelector("[data-photo-close]");
  let activeIndex = 0;
  let activeTrigger;

  const showPhoto = (index) => {
    activeIndex = index;
    const photo = photos[activeIndex];
    enlargedImage.src = photo.currentSrc || photo.src;
    enlargedImage.alt = photo.alt;

    const photoCaption = photo.closest("figure").querySelector("figcaption");
    caption.textContent = photoCaption ? photoCaption.textContent.trim() : "";
    caption.hidden = !caption.textContent;

    previousButton.disabled = activeIndex === 0;
    nextButton.disabled = activeIndex === photos.length - 1;
    status.textContent = `${activeIndex + 1} sur ${photos.length}`;
  };

  photos.forEach((photo, index) => {
    const trigger = document.createElement("button");
    trigger.className = "photo-viewer__trigger";
    trigger.type = "button";
    trigger.setAttribute("aria-label", `Agrandir : ${photo.alt}`);
    photo.before(trigger);
    trigger.append(photo);
    trigger.addEventListener("click", () => {
      activeTrigger = trigger;
      showPhoto(index);
      dialog.showModal();
      closeButton.focus();
    });
  });

  previousButton.addEventListener("click", () => showPhoto(activeIndex - 1));
  nextButton.addEventListener("click", () => showPhoto(activeIndex + 1));
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener("close", () => activeTrigger.focus());
}

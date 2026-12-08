/* =====================================================================
   EDIT HERE: PROJECTS
   Each { ... } block is one project. Copy a block to add one, delete a
   block to remove one. Keep the commas between blocks.
   - images:  list of images. The FIRST one is the cover; all are shown in
              the project view. Each image has:
                src     path inside assets/images/
                alt     short description for screen readers
                ratio   the image's own "width / height" in pixels, so nothing is cropped
                caption (optional) label shown under the image in the project view
   - layout:  "a" left, "b" right and lower, "c" centred (repeat a, b, c for more)
   - details: label/value pairs shown in the project view
   ===================================================================== */
const PROJECTS = [
  {
    title: "Snap-8 Peptide Serum",
    category: "Product Advertisement",
    description: "Promotional advertisement for a peptide serum, the product vial and three short benefit callouts.",
    images: [
      { src: "assets/images/snap8-serum.jpg", ratio: "544 / 683",
        alt: "Advertisement for Snap-8 10 mg peptide serum: headline 'The Science of Youthful Skin', a green vial in front of a large teal SNAP-8 wordmark, three benefit callouts and a 'Discover EvoLabs Innovation' button." }
    ],
    layout: "a",
    details: [["Type", "Product advertisement"], ["Year", "2025"], ["Tools", "Canva, Affinity"]],
    
  },
  {
    title: "Project Bachpanshala",
    category: "Awareness Poster / Campaign Design",
    description: "Designs for InAmigos Foundation's Project Bachpanshala: an awareness poster, a campaign design and a CSR partnership poster.",
    images: [
      { src: "assets/images/bachpanshala-awareness-poster.jpg", ratio: "1080 / 1350", caption: "Awareness poster",
        alt: "Awareness poster: black-and-white photo of a smiling child holding a schoolbook, with large white serif text 'Bridging The Education Gap', the InAmigos logo and a 'Support a child today!' button." },
      { src: "assets/images/bachpanshala-campaign-design.jpg", ratio: "1080 / 1350", caption: "Campaign design",
        alt: "Campaign design: three vertical photo panels of children beside the title 'Bridging the Education Gap, Project Bachpanshala' and the highlighted line 'Every child deserves a chance to learn and dream'." },
      { src: "assets/images/bachpanshala-csr-partnership-poster.png", ratio: "1587 / 2245", caption: "CSR partnership poster",
        alt: "CSR partnership poster: a photo of volunteers talking with children seated outdoors under a tree, with the title 'Together, We Build Stronger Communities', the line 'Empowering Indian Communities Together'" }
    ],
    layout: "b",
    details: [["Type", "Awareness poster, campaign design and CSR partnership poster"], ["Year", "2025"], ["Tools", "Canva, Affinity"]],
    
  },
  {
    title: "Kulturekatta",
    category: "Logo Design",
    description: "Logo design featuring a diya inside a lotus-petal.'",
    images: [
      { src: "assets/images/kulturekatta-logo.png", ratio: "952 / 816",
        alt: "Kulturekatta logo: an orange line-art diya inside a lotus-petal mandala above the name KULTUREKATTA and the tagline 'Where Art Meets Togetherness'." },
      { src: "assets/images/kulturekatta-kokedama-chai.png", ratio: "1 / 1", caption: "Kokedama & Chai",
        alt: "KultureKatta design: a hanging green fern kokedama in sunlight, with the arched title 'Kokedama & Chai' and the line 'Pune's Chillest Evening Plan!'." },
      { src: "assets/images/kulturekatta-mandala-diya-diwali.png", ratio: "1 / 1", caption: "Create Your Own Mandala Diya This Diwali",
        alt: "KultureKatta Diwali design: two golden diyas on a warm yellow mandala-patterned background with the title 'Create Your Own Mandala Diya This Diwali!' and the line 'A Festive Evening of Art, Light & Culture'." }
    ],
    layout: "c",
    details: [["Type", "Logo and social media designs"], ["Year", "2025"], ["Tools", "Canva, Affinity"]]
  }
];
/* ===================== END OF EDITABLE AREA ===================== */

const grid = document.getElementById("work-grid");
const dlg = document.getElementById("case");
const body = document.getElementById("case-body");

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

// Image in a frame with its own ratio (no cropping); shows a labelled placeholder if the file is missing.
function media(img) {
  const f = el("div", "media");
  f.style.aspectRatio = img.ratio;
  f.dataset.label = "Replace with " + img.src;
  const i = new Image();
  i.alt = img.alt; i.loading = "lazy"; i.decoding = "async";
  i.onerror = () => { i.remove(); f.classList.add("ph"); };
  i.src = img.src;
  f.append(i);
  return f;
}

PROJECTS.forEach((p) => {
  const art = el("article", "work work-" + p.layout);
  const btn = el("button", "work-btn");
  btn.type = "button";
  const cap = el("span", "cap");
  cap.append(el("span", "t", p.title), el("span", "c", p.category));
  btn.append(media(p.images[0]), cap, el("span", "d", p.description));
  btn.addEventListener("click", () => openCase(p));
  art.append(btn);
  grid.append(art);
});

function openCase(p) {
  body.replaceChildren();
  const close = el("button", "close", "Close");
  close.type = "button";
  close.addEventListener("click", () => dlg.close());
  const h = el("h2", "", p.title);
  h.id = "case-title";
  const dl = el("dl", "facts");
  p.details.forEach(([k, v]) => { const r = el("div"); r.append(el("dt", "", k), el("dd", "", v)); dl.append(r); });
  const imgs = el("div", "case-imgs");
  p.images.forEach((im) => {
    const fig = el("figure");
    fig.append(media(im));
    if (im.caption) fig.append(el("figcaption", "", im.caption));
    imgs.append(fig);
  });
  body.append(close, el("p", "c", p.category), h, el("p", "big", p.description), el("p", "", p.story), dl, imgs);
  dlg.showModal();
}
dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

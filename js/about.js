function renderSectionWith(aboutData) {
    const { paragraphs } = aboutData

    return (
        `
        <article class="detail-main-article">
        ${paragraphs.map(para => {
          return (
            `<section class="detail-main-article-section">
                <h2 class="new-subheading">${para.subheading}</h2>
                <pre class="section-paragraphs">${para.text}</pre>
            </section>`
          )
        }).join("")}
        </article>
        `
    )
}

export function renderAbout(element, aboutData) {
    element.innerHTML = renderSectionWith(aboutData)

    const aboutHeadHTML = `
        <div class="about-head-container">
            <img src="${aboutData.entry_img_path}" alt="" class="detail-about-img" loading="lazy">
            <section class="head-of-about-detail">
                <h1 class="detail-about-title">
                    Hi there! My name is <span class="underlined">${aboutData.name}</span> and welcome to my learning journal.
                </h1>
                <div class="detail-about-description">
                    After several months of learning in the ${aboutData.learning_path}, I've made the big jump over to the Bootcamp to get expert code reviews of my Solo Projects projects .
                </div>
            </section>
        </div>
    `

    const mainContainerAboutEl = document.querySelector(".main-container-about")

    if (mainContainerAboutEl) {
        mainContainerAboutEl.insertAdjacentHTML("afterbegin", aboutHeadHTML)
    }
}
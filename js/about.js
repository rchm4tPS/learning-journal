import { journalEntries } from "../data/journal-entries.js"

function temp(journal) {
    const {
        uuid, entry_date, entry_title, entry_subtitle,
        entry_img_path, paragraphs
    } = journal

    return (
        `
        <section class="head-of-journal-detail">
            <p class="detail-entry-date">${entry_date}</p>
            <h1 class="detail-entry-title">${entry_title}</h1>
            <div class="detail-entry-description">${entry_subtitle}</div>
        </section>
        <img src="${entry_img_path}" alt="" class="detail-entry-img" loading="lazy">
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

export function renderAbout(element) {
    element.innerHTML = temp(journalEntries[0])
}
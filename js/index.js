import { journalEntries } from "../data/journal-entries.js"
import { aboutData } from "../data/about-data.js"

const featuringEntryEl = document.querySelector(".featuring-entry")
const mainBlogEl = document.querySelector("main.blog section.main-blog");
const mainAboutEl = document.querySelector("main.about section.main-about");
const containerEl = document.querySelector("div.container");

if (containerEl) {
    let renderPromise;

    // journalEntries[0] is a dummy data used once here

    if (featuringEntryEl) {
        featuringEntryEl.innerHTML = `
            <p class="featuring-entry-date">${journalEntries[0].entry_date}</p>
            <h1 class="featuring-entry-title">${journalEntries[0].entry_title}</h1>
            <div class="featuring-entry-description">
                ${journalEntries[0].entry_subtitle}
            </div>
        `
        
        renderPromise = Promise.resolve()
    }
    else if (mainBlogEl) {
        renderPromise = import("./blog.js").then(module => {
            module.renderBlog(mainBlogEl, journalEntries[0]);
        }).catch(err => 
            console.error("Failed to load blog module: ", err)
        );
    }
    else if (mainAboutEl) {
        renderPromise = import("./about.js").then(module => {
            module.renderAbout(mainAboutEl, aboutData);
        }).catch(err => 
            console.error("Failed to load about module:", err)
        ); 
    } 
    else {
        // For pages with no dynamic content
        renderPromise = Promise.resolve();
    }

    renderPromise.finally(() => {
        containerEl.classList.remove("content-hidden");
    });
}
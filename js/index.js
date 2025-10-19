const mainAboutEl = document.querySelector("main.about section.main-about");

if (mainAboutEl) {
    import("./about.js").then(module => {
        module.renderAbout(mainAboutEl)
    })
}
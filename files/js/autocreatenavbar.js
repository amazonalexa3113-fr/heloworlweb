// a script used to create the stupid navigation bar
// if u created a new html file but don't know what to do to redirect urself there, add this line in const pages
// { file: "whatever_that_file_is.html", en: "english translation", vi: "vietnamese translation" },

// now stop doing the conventional way of cloning the same index.html and recode everything

// creation

// detect language (language detection, this line is vibe-coded lmfao, the rest was coded by hand)
const lang = document.documentElement.lang;
// select destination folder
const folder = lang === "vi" ? "../vi/" : "../en/";

// the navigation bar
const navbar = document.createElement("header");
navbar.id = "navigationbar";
document.body.prepend(navbar);

// the texts
// title:
const title = document.createElement("h1");
title.textContent = lang === "vi" ? "chào cu" : "hi hello";
navbar.appendChild(title);

// the navigation buttons (vibe-coded, cuz ts looks complex lmfao)
// navigation bar that contains the button
const navbtns = document.createElement("nav");
navbtns.id = "navigationbtns";
navbar.appendChild(navbtns);

// (vibe-coded part here)
// navigation pages
const pages = [
    { file: "index.html", en: "home", vi: "trang chủ" },
    { file: "about.html", en: "about", vi: "giới thiệu" },
    { file: "previews.html", en: "previews", vi: "xem trước" },
    { file: "social.html", en: "social medias", vi: "mạng xã hội" },
    { file: "updates.html", en: "updates", vi: "cập nhật" },
    { file: "collection.html", en: "collections", vi: "bộ sưu tập" },
    { file: "funfacts.html", en: "fun facts", vi: "sự thật thú vị" },
    { file: "silly.html", en: "silly", vi: "linh tinh" }
];

// generate links
pages.forEach(page => {
    // don't show the current page's link
    const currentPage = window.location.pathname.split("/").pop();

    if (currentPage === page.file) return;

    const link = document.createElement("a");

    link.href = folder + page.file;
    link.textContent = lang === "vi" ? page.vi : page.en;

    navbtns.appendChild(link);
});
// (rest are hand-coded)

// the button that toggles the navigation bar's visibility
// off
const hideheader = document.createElement("button");
hideheader.id = "hideheader";
hideheader.textContent = lang === "vi" ? "ẩn thanh này" : "hide this bar";
navbar.appendChild(hideheader);

// on
const showheader = document.createElement("button");
showheader.id = "showheader";
showheader.textContent = lang === "vi" ? "hiển thị thanh điều hướng" :"show navigation bar";
navbar.after(showheader);

navbar.style.display = "block"; // show the navigation bar
showheader.style.display = "none"; // hide the show button
hideheader.style.display = "block"; // show the hide button

hideheader.style.margin = "0 auto"; // center the hide button

hideheader.addEventListener("click", () => {
    showheader.style.display = "block"; // show the show button
    navbar.style.display = "none"; // hide the navigation bar upon clicking the button
})

showheader.addEventListener("click", () => {
    showheader.style.display = "none"; // hide the show button
    navbar.style.display = "block"; // show the navigation bar
})
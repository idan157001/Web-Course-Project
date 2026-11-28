function create_singer_card(singer){
    const article = document.createElement("article");

    const singer_name = document.createElement("h2");
    singer_name.textContent = singer.name;

    const singer_data = document.createElement("p");
    const singer_gender_hebrew = singer.gender === "male" ? "זכר" : "נקבה";
    singer_data.textContent = `${singer_gender_hebrew} | שנת לידה: ${singer.year} | גיל: ${2026 - singer.year}`;

    const desc = document.createElement("p");
    desc.textContent = singer.description;

    const img = document.createElement("img");

    img.src=singer.pic
    img.alt=singer.name
    img.style.width="200px"
    img.style.height="200px"


    article.appendChild(singer_name);
    article.appendChild(singer_data);
    article.appendChild(img);
    article.appendChild(desc);

    return article;
}

function display_singers(singers_list){
    const singerContainer = document.getElementById("singers-container");
    singerContainer.innerHTML = "";
    singers_list.forEach((singer) =>{
        const singerCard = create_singer_card(singer);
        singerContainer.appendChild(singerCard);
    })
}

addEventListener("click",(event) =>{
    if (event.target.tagName === "BUTTON") {
        console.log(event.target.id);
        const buttonid = event.target.id;
        if (buttonid === "all") {
            display_singers(singers);
        }
        else if (buttonid === "female") {
            const female_singer = singers.filter(singer => singer.gender ==="female");
            display_singers(female_singer);
        }
        else if (buttonid === "male") {
            const male_singer = singers.filter(singer => singer.gender ==="male");
            display_singers(male_singer);
        }
        else if (buttonid === "under-30") {
            const under_30 = singers.filter(singer => 2026 - singer.year < 30);
            display_singers(under_30);
        }
        else if (buttonid === "male-over-30") {
            const male_over_30 = singers.filter(singer => singer.gender === "male" && 2026 - singer.year > 30);
            display_singers(male_over_30);
        }
        else if (buttonid === "female-over-28") {
            const female_over_28 = singers.filter(singer => singer.gender === "female" && 2026 - singer.year > 28);
            display_singers(female_over_28);
        }
    }
})
display_singers(singers);
const personer = [
  {
    fornavn: "Tetsuya",
    etternavn: "Kuroko",
    stilling: "Point guard - Seirin High",
    info: "Spiller som er kjent for usynlige pasninger og lagspill.",
    bilde: "bilder/Kuroko.jpg",
    telefon: {
      privat: "67",
      jobb: "67"
    }
  },
  {
    fornavn: "Taiga",
    etternavn: "Kagami",
    stilling: "Power forward - Seirin High",
    info: "Veldig atletisk spiller med sterke dunker.",
    bilde: "bilder/Kagami.jpg",
    telefon: {
      privat: "6767",
      jobb: "6767"
    } 
  },
  {
    fornavn: "Ryota",
    etternavn: "Kise",
    stilling: "Small forward - Kaijo High",
    info: "Kan kopiere teknikker fra andre spillere.",
    bilde: "bilder/Kise.jpg",
    telefon: {
      privat: "676767",
      jobb: "676767"
    }
  },
  {
    fornavn: "Daiki",
    etternavn: "Aomine",
    stilling: "Shooting guard - Too Academy",
    info: "Ekstremt rask og veldig god til å skåre.",
    bilde: "bilder/Aomine.jpg",
    telefon: {
      privat: "67676767",
      jobb: "67676767"
    }
  },
  {
    fornavn: "Shintaro",
    etternavn: "Midorima",
    stilling: "Shooting guard - Shutoku High",
    info: "Spesialist på 3-poengsskudd.",
    bilde: "bilder/Midorima.jpg",
    telefon: {
      privat: "6767676767",
      jobb: "6767676767"
    }
  },
  {
    fornavn: "Atsushi",
    etternavn: "Murasakibara",
    stilling: "Center - Yosen High",
    info: "Veldig høy og dominerer i forsvar.",
    bilde: "bilder/Murasakibara.jpg",
    telefon: {
      privat: "676767676767",
      jobb: "676767676767"
    }
  },
  {
    fornavn: "Seijuro",
    etternavn: "Akashi",
    stilling: "Point guard / Kaptein - Rakuzan High",
    info: "Sterk leder med god kontroll over laget.",
    bilde: "bilder/Akashi.jpg",
    telefon: {
      privat: "67676767676767",
      jobb: "67676767676767"
    }
  }
];

const input = document.getElementById("searchInput");
const btn = document.getElementById("searchBtn");
const output = document.getElementById("output");

function søkPerson() {
  const søk = input.value.toLowerCase();
  output.innerHTML = "";

  const treff = personer.filter(p =>
    p.fornavn.toLowerCase().includes(søk) ||
    p.etternavn.toLowerCase().includes(søk)
  );

  if (treff.length === 0) {
    const feil = document.createElement("p");
    feil.innerText = "Ingen personer funnet.";
    feil.classList.add("error");
    output.appendChild(feil);
  } else {
    treff.forEach(p => {
      const card = document.createElement("div");
      card.classList.add("card");

      const navn = document.createElement("h3");
      navn.innerText = p.fornavn + " " + p.etternavn;

      const img = document.createElement("img");
      img.src = p.bilde;

      const stilling = document.createElement("p");
      stilling.innerText = "Stilling: " + p.stilling;

      const info = document.createElement("p");
      info.innerText = p.info;

      const telefon = document.createElement("p");
      telefon.innerText =
        "Privat: " + p.telefon.privat +
        " | Jobb: " + p.telefon.jobb;

      card.appendChild(navn);
      card.appendChild(img);
      card.appendChild(stilling);
      card.appendChild(info);
      card.appendChild(telefon);

      output.appendChild(card);
    });
  }

  input.value = "";
}

btn.addEventListener("click", søkPerson);

input.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    søkPerson();
  }
});
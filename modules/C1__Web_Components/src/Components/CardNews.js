class CardNews extends HTMLElement {
  constructor() {
    super();

    const shadow = this.attachShadow({ mode: "open" });
    shadow.appendChild(this.build());
    shadow.appendChild(this.styles());
  }

  build() {
    const componentRoot = document.createElement("div");
    componentRoot.setAttribute("class", "card");

    const cardLeft = document.createElement("div");
    cardLeft.setAttribute("class", "card_left");

    const cardRight = document.createElement("div");
    cardRight.setAttribute("class", "card_right");

    componentRoot.appendChild(cardLeft);
    componentRoot.appendChild(cardRight);

    const autor = document.createElement("span");
    autor.textContent = `by ${this.getAttribute("autor") || "Anonymous"}`;

    const linkTitle = document.createElement("a");
    linkTitle.textContent = this.getAttribute("title");
    linkTitle.href = this.getAttribute("link-url") || "#";

    const newsContent = document.createElement("p");
    newsContent.textContent = this.getAttribute("content");

    cardLeft.appendChild(autor);
    cardLeft.appendChild(linkTitle);
    cardLeft.appendChild(newsContent);

    const newsImage = document.createElement("img");
    newsImage.src = this.getAttribute("photo") || "assets/l60Hf.png";
    newsImage.alt = "Foto da notícia";
    cardRight.appendChild(newsImage);

    return componentRoot;
  }

  styles() {
    const style = document.createElement("style");
    style.textContent = `
      .card {
        width: 80%;
        display: flex;
        flex-direction: row;
        box-shadow: 1px 0px 31px -10px rgba(0,0,0,0.9);
        -webkit-box-shadow: 1px 0px 31px -10px rgba(0,0,0,0.9);
        -moz-box-shadow: 1px 0px 31px -10px rgba(0,0,0,0.9);
        justify-content: space-between;
      }

      .card_left {
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding-left: 10px;
      }

      .card_left > span {
        font-weight: 400;
      }

      .card_left > a {
        margin-top: 15px;
        font-size: 25px;
        color: black;
        text-decoration: none;
        font-weight: bold;
      }

      .card_left > p {
        color: rgb(70, 70, 70);

      }
    `;

    return style;
  }
}

customElements.define("card-news", CardNews);

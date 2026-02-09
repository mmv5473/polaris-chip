import { LitElement, html, css } from 'lit';

/**
 * Now it's your turn. Here's what we need to try and do:
 * 1. Get you HTML from your card working in here 
 * 2. Get your CSS rescoped as needed to work here
 */

export class MyCard extends LitElement {

  static get tag() {
    return 'my-card';
  }

  constructor() {
    super();
    this.title = "My card";
  }

  static get styles() {
    return css`
      :host {
        display: block;
      }
      .card {
  display: inline-block;
  text-align: center;
  width: 400px;
  border:2px solid black;
  border-radius: 4px;
  margin: 16px 8px;
}

@media (max-width: 500px) {
  div {
    transform: scale(0.7);
  }
}

.details {
  display: block;
  background-color: navy;
  color: white;
  margin: 8px 142px;
  padding: 8px 32px;
  border-radius: 16px;
}

@media screen and (min-width: 500px) and (max-width: 800px) {
  .details {
    display: block;
    margin: 8px 142px;
    padding: 8px 32px;
    border-radius: 16px;
  }
}

.card-image {
  width: 300px;
  padding-top: 10px;

}

.card.fancy {
  background-color: hotpink;
}

.card-title {
  font-size: 32px;
  font-weight: bold;
}
    `
  }

  render() {
    return html`<div>${this.title}</div>`;
    
  }

  static get properties() {
    return {
      title: { type: String },
    };
  }
}

globalThis.customElements.define(MyCard.tag, MyCard);


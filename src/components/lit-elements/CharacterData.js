import { LitElement, html, css } from "lit-element";

class CharacterData extends LitElement {
  static get styles() {
    return [css`
      :host {
        display: block;
      }

      .character-card {
        background: white;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        transition: transform 0.2s, box-shadow 0.2s;
        cursor: pointer;
        height: 100%;
        display: flex;
        flex-direction: column;
      }

      .character-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(0,0,0,0.15);
      }

      .character-image {
        width: 100%;
        height: 200px;
        object-fit: cover;
        cursor: pointer;
      }

      .character-info {
        padding: 1rem;
        flex: 1;
        display: flex;
        flex-direction: column;
      }

      .character-name {
        font-size: 1.1rem;
        font-weight: bold;
        color: #343a40;
        margin-bottom: 0.5rem;
      }

      .character-status {
        display: inline-block;
        padding: 0.25rem 0.5rem;
        border-radius: 12px;
        font-size: 0.75rem;
        font-weight: 500;
        text-transform: uppercase;
        margin-bottom: 0.75rem;
      }

      .status-alive {
        background: #d4edda;
        color: #155724;
      }

      .status-dead {
        background: #f8d7da;
        color: #721c24;
      }

      .status-unknown {
        background: #e2e3e5;
        color: #383d41;
      }

      .character-details {
        font-size: 0.875rem;
        color: #6c757d;
        margin-bottom: 1rem;
        flex: 1;
      }

      .character-details div {
        margin-bottom: 0.25rem;
      }

      .favorite-btn {
        background: #dc3545;
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.875rem;
        transition: background-color 0.2s;
        width: 100%;
        margin-top: auto;
      }

      .favorite-btn:hover {
        background: #c82333;
      }

      .favorite-btn.favorited {
        background: #28a745;
      }

      .favorite-btn.favorited:hover {
        background: #218838;
      }

      @media (max-width: 768px) {
        .character-image {
          height: 180px;
        }
        
        .character-info {
          padding: 0.75rem;
        }
      }
    `];
  }

  static get properties() {
    return {
      character: { type: Object },
      isFavorite: { type: Boolean }
    };
  }

  constructor() {
    super();
    this.character = {};
    this.isFavorite = false;
  }

  handleImageClick(e) {
    e?.stopPropagation();
    this.dispatchEvent(new CustomEvent('show-detail', {
      detail: { character: this.character },
      bubbles: true
    }));
  }

  handleFavoriteClick(e) {
    e?.stopPropagation();
    this.dispatchEvent(new CustomEvent('toggle-favorite', {
      detail: { character: this.character },
      bubbles: true
    }));
  }

  getStatusClass(status) {
    if (!status) return 'status-unknown';
    const statusLower = status?.toLowerCase();
    if (statusLower === 'alive') return 'status-alive';
    if (statusLower === 'dead') return 'status-dead';
    return 'status-unknown';
  }

  render() {
    if (!this.character || !this.character?.id) {
      return html`<div>Cargando personaje...</div>`;
    }

    return html`
      <div class="character-card">
        <img 
          class="character-image"
          src="${this.character?.image || '/public/assets/images/no_image.png'}"
          alt="${this.character?.name}"
          @click="${this.handleImageClick}"
          @error="${e => e.target.src = '/public/assets/images/no_image.png'}"
        >
        <div class="character-info">
          <div class="character-name">${this.character?.name}</div>
          <div class="character-status ${this.getStatusClass(this.character?.status)}">
            ${this.character?.status || 'Desconocido'}
          </div>
          <div class="character-details">
            <div><strong>Especie:</strong> ${this.character?.species || 'Desconocida'}</div>
            <div><strong>Género:</strong> ${this.character?.gender || 'Desconocido'}</div>
            <div><strong>Ubicación:</strong> ${this.character?.location?.name || 'Desconocida'}</div>
          </div>
          <button 
            class="favorite-btn ${this.isFavorite ? 'favorited' : ''}"
            @click="${this.handleFavoriteClick}">
            ${this.isFavorite ? '❤️ Quitar de favoritos' : '🤍 Agregar a favoritos'}
          </button>
        </div>
      </div>
    `;
  }
}

customElements.define("character-data", CharacterData);
import { LitElement, html, css } from "lit-element";

class CharacterFavorites extends LitElement {
  static get styles() {
    return [css`
      :host {
        display: block;
      }

      .favorites-container {
        width: 100%;
      }

      .favorites-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 1rem;
        margin-top: 1rem;
      }

      .favorite-card {
        background: white;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        transition: transform 0.2s;
        border: 1px solid #dee2e6;
      }

      .favorite-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      }

      .favorite-image {
        width: 100%;
        height: 150px;
        object-fit: cover;
        cursor: pointer;
      }

      .favorite-info {
        padding: 1rem;
      }

      .favorite-name {
        font-weight: bold;
        color: #343a40;
        margin-bottom: 0.5rem;
        font-size: 1rem;
      }

      .favorite-status {
        display: inline-block;
        padding: 0.2rem 0.4rem;
        border-radius: 10px;
        font-size: 0.7rem;
        font-weight: 500;
        text-transform: uppercase;
        margin-bottom: 0.5rem;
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

      .favorite-details {
        font-size: 0.8rem;
        color: #6c757d;
        margin-bottom: 0.75rem;
      }

      .favorite-details div {
        margin-bottom: 0.2rem;
      }

      .actions {
        display: flex;
        gap: 0.5rem;
      }

      .remove-btn {
        background: #dc3545;
        color: white;
        border: none;
        padding: 0.4rem 0.8rem;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.8rem;
        flex: 1;
        transition: background-color 0.2s;
      }

      .remove-btn:hover {
        background: #c82333;
      }

      .detail-btn {
        background: #007bff;
        color: white;
        border: none;
        padding: 0.4rem 0.8rem;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.8rem;
        flex: 1;
        transition: background-color 0.2s;
      }

      .detail-btn:hover {
        background: #0056b3;
      }

      .empty-message {
        text-align: center;
        color: #6c757d;
        padding: 2rem;
        font-style: italic;
      }

      @media (max-width: 768px) {
        .favorites-grid {
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        }
        
        .favorite-image {
          height: 120px;
        }
        
        .favorite-info {
          padding: 0.75rem;
        }
      }
    `];
  }

  static get properties() {
    return {
      characters: { type: Array }
    };
  }

  constructor() {
    super();
    this.characters = [];
  }

  handleRemoveFavorite(character, e) {
    e?.stopPropagation();
    this.dispatchEvent(new CustomEvent('remove-favorite', {
      detail: { character },
      bubbles: true
    }));
  }

  handleShowDetail(character, e) {
    e?.stopPropagation();
    this.dispatchEvent(new CustomEvent('show-detail', {
      detail: { character },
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

  renderCharacterCard(character) {
    return html`
      <div class="favorite-card">
        <img 
          class="favorite-image"
          src="${character?.image || '/public/assets/images/no_image.png'}"
          alt="${character?.name}"
          @click="${(e) => this.handleShowDetail(character, e)}"
          @error="${e => e.target.src = '/public/assets/images/no_image.png'}"
        >
        <div class="favorite-info">
          <div class="favorite-name">${character?.name}</div>
          <div class="favorite-status ${this.getStatusClass(character?.status)}">
            ${character?.status || 'Desconocido'}
          </div>
          <div class="favorite-details">
            <div><strong>Especie:</strong> ${character?.species || 'Desconocida'}</div>
            <div><strong>Género:</strong> ${character?.gender || 'Desconocido'}</div>
          </div>
          <div class="actions">
            <button 
              class="detail-btn"
              @click="${(e) => this.handleShowDetail(character, e)}">
              Ver Detalles
            </button>
            <button 
              class="remove-btn"
              @click="${(e) => this.handleRemoveFavorite(character, e)}">
              Eliminar
            </button>
          </div>
        </div>
      </div>
    `;
  }

  render() {
    if (!this.characters || this.characters?.length === 0) {
      return html`
        <div class="favorites-container">
          <div class="empty-message">
            No tienes personajes favoritos aún. ¡Agrega algunos desde la lista principal!
          </div>
        </div>
      `;
    }

    return html`
      <div class="favorites-container">
        <div style="margin-bottom: 1rem; color: #6c757d;">
          Total de favoritos: ${this.characters?.length}
        </div>
        <div class="favorites-grid">
          ${this.characters?.map(character => this.renderCharacterCard(character))}
        </div>
      </div>
    `;
  }
}

customElements.define("character-favorites", CharacterFavorites);
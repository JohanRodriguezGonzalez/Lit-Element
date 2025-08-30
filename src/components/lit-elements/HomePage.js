import { LitElement, html, css } from "lit-element";

class HomePage extends LitElement {
  static get styles() {
    return [css`
      :host {
        display: block;
        font-family: system-ui, -apple-system, sans-serif;
        line-height: 1.6;
      }

      header {
        background: #f8f9fa;
        padding: 2rem;
        text-align: center;
        border-bottom: 2px solid #dee2e6;
        margin-bottom: 2rem;
      }

      header img {
        max-width: 200px;
        height: auto;
        margin-bottom: 1rem;
      }

      header h1 {
        color: #343a40;
        margin: 0;
        font-size: 2.5rem;
        font-weight: bold;
      }

      main {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 1rem;
      }

      section {
        background: white;
        border-radius: 8px;
        padding: 2rem;
        margin-bottom: 2rem;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        border: 1px solid #dee2e6;
      }

      section h1 {
        color: #495057;
        font-size: 1.5rem;
        margin-bottom: 1rem;
        border-bottom: 2px solid #007bff;
        padding-bottom: 0.5rem;
      }

      ul {
        list-style: none;
        padding: 0;
      }

      li {
        background: #f8f9fa;
        margin-bottom: 0.75rem;
        padding: 1rem;
        border-left: 4px solid #007bff;
        border-radius: 0 4px 4px 0;
      }

      li:last-child {
        margin-bottom: 0;
      }

      a {
        color: #007bff;
        text-decoration: none;
        font-weight: 500;
      }

      a:hover {
        color: #0056b3;
        text-decoration: underline;
      }

      .character-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 1.5rem;
        margin-top: 2rem;
      }

      .character-card {
        background: white;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        transition: transform 0.2s, box-shadow 0.2s;
        cursor: pointer;
      }

      .character-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(0,0,0,0.15);
      }

      .character-image {
        width: 100%;
        height: 200px;
        object-fit: cover;
      }

      .character-info {
        padding: 1rem;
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

      .favorite-btn {
        background: #dc3545;
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.875rem;
        margin-top: 0.75rem;
        transition: background-color 0.2s;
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

      .modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 1000;
      }

      .modal.show {
        display: flex;
      }

      .modal-content {
        background: white;
        border-radius: 8px;
        max-width: 500px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
      }

      .modal-header {
        padding: 1.5rem;
        border-bottom: 1px solid #dee2e6;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .modal-title {
        font-size: 1.25rem;
        font-weight: bold;
        color: #343a40;
        margin: 0;
      }

      .modal-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: #6c757d;
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .modal-body {
        padding: 1.5rem;
      }

      .character-detail {
        text-align: center;
      }

      .character-detail img {
        width: 150px;
        height: 150px;
        border-radius: 50%;
        margin-bottom: 1rem;
        object-fit: cover;
      }

      .detail-info {
        text-align: left;
        margin-top: 1rem;
      }

      .detail-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 0.5rem;
      }

      .detail-label {
        font-weight: bold;
        color: #6c757d;
      }

      .favorites-modal .character-grid {
        margin-top: 1rem;
      }

      .empty-favorites {
        text-align: center;
        padding: 2rem;
        color: #6c757d;
      }

      @media (max-width: 768px) {
        .character-grid {
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 1rem;
        }
        
        header {
          padding: 1.5rem 1rem;
        }
        
        section {
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }
      }
    `];
  }

  static get properties() {
    return {
      characters: { type: Array },
      favorites: { type: Array },
      selectedCharacter: { type: Object },
      showModal: { type: Boolean },
      showFavoritesModal: { type: Boolean },
      loading: { type: Boolean }
    };
  }

  constructor() {
    super();
    this.characters = [];
    this.favorites = JSON.parse(localStorage.getItem('rickMortyFavorites') || '[]');
    this.selectedCharacter = null;
    this.showModal = false;
    this.showFavoritesModal = false;
    this.loading = true;
    this.fetchCharacters();
  }

  async fetchCharacters() {
    this.loading = true;
    try {
      const response = await fetch('https://rickandmortyapi.com/api/character/');
      const data = await response?.json();
      this.characters = data?.results;
    } catch (error) {
      console.error('Error fetching characters:', error);
      this.characters = [];
    } finally {
      this.loading = false;
    }
  }

  toggleFavorite(character) {
    const isFavorite = this.favorites?.some(fav => fav?.id === character?.id);
    
    if (isFavorite) {
      this.favorites = this.favorites?.filter(fav => fav?.id !== character?.id);
    } else {
      this.favorites = [...this.favorites, character];
    }
    
    localStorage.setItem('rickMortyFavorites', JSON.stringify(this.favorites));
    this.requestUpdate();
  }

  showCharacterDetail(character) {
    this.selectedCharacter = character;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.showFavoritesModal = false;
    this.selectedCharacter = null;
  }

  showFavorites() {
    this.showFavoritesModal = true;
  }

  isFavorite(character) {
    return this.favorites?.some(fav => fav?.id === character?.id);
  }

  renderCharacterCard(character) {
    return html`
      <character-data 
        .character="${character}"
        .isFavorite="${this.isFavorite(character)}"
        @toggle-favorite="${() => this.toggleFavorite(character)}"
        @show-detail="${() => this.showCharacterDetail(character)}">
      </character-data>
    `;
  }

  renderModal() {
    if (!this.showModal || !this.selectedCharacter) return '';
    
    return html`
      <div class="modal show" @click="${this.closeModal}">
        <div class="modal-content" @click="${e => e?.stopPropagation()}">
          <div class="modal-header">
            <h3 class="modal-title">${this.selectedCharacter?.name}</h3>
            <button class="modal-close" @click="${this.closeModal}">&times;</button>
          </div>
          <div class="modal-body">
            <div class="character-detail">
              <img src="${this.selectedCharacter?.image}" alt="${this.selectedCharacter?.name}">
              <div class="detail-info">
                <div class="detail-row">
                  <span class="detail-label">Estado:</span>
                  <span>${this.selectedCharacter?.status}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Especie:</span>
                  <span>${this.selectedCharacter?.species}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Género:</span>
                  <span>${this.selectedCharacter?.gender}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Ubicación:</span>
                  <span>${this.selectedCharacter?.location?.name || 'Desconocida'}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Origen:</span>
                  <span>${this.selectedCharacter?.origin?.name || 'Desconocido'}</span>
                </div>
                <button 
                  class="favorite-btn ${this.isFavorite(this.selectedCharacter) ? 'favorited' : ''}"
                  @click="${() => this.toggleFavorite(this.selectedCharacter)}">
                  ${this.isFavorite(this.selectedCharacter) ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderFavoritesModal() {
    if (!this.showFavoritesModal) return '';
    
    return html`
      <div class="modal show" @click="${this.closeModal}">
        <div class="modal-content favorites-modal" @click="${e => e?.stopPropagation()}">
          <div class="modal-header">
            <h3 class="modal-title">Favoritos (${this.favorites?.length})</h3>
            <button class="modal-close" @click="${this.closeModal}">&times;</button>
          </div>
          <div class="modal-body">
            ${this.favorites?.length === 0 
              ? html`<div class="empty-favorites">No tienes favoritos aún</div>`
              : html`
                <character-favorites .characters="${this.favorites}"></character-favorites>
              `
            }
          </div>
        </div>
      </div>
    `;
  }

  render() {
    return html`
       <header>
        <img src="../../public/logotype.png" />
        <h1>Training</h1>
      </header>
      <main>
        <section>
          <h1>Requisitos minimos</h1>
          <ul>
            <li>Realizar una petición al siguiente <a href="https://rickandmortyapi.com/api/character/" target="_blank" rel="noopener noreferrer">endpoint</a> para obtener una lista de personajes</li>
            <li>Renderizar en un componente llamado character-data la image y nombre de cada personaje</li>
            <li>Cuando se haga clic en la imagen del personaje, se debe mostrar un modal con datos más detallados del personaje</li>
          </ul>
        </section>
        <section>
          <h1>Requisitos deseables</h1>
          <ul>
            <li>En el componente character-data, agregar un botón que permita añadir y eliminar el personaje a una lista de favoritos</li>
            <li>Crear un botón que muestre la lista de favoritos</li>
            <li>La lista de favoritos debe ser un nuevo componente llamaddo character-favorites</li>
            <li>Poder eliminar personajes desde la lista de favoritos</li>
            <li>Al dar clic en un personaje desde la lista de favoritos, se debe mostrar el modal con el detalle del personaje</li>
          </ul>
        </section>

        ${this.loading 
          ? html`<div style="text-align: center; padding: 2rem;">Cargando personajes...</div>`
          : html`
            <section>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <h1>Personajes de Rick y Morty</h1>
                <button class="favorite-btn" @click="${this.showFavorites}">
                  Ver Favoritos (${this.favorites?.length})
                </button>
              </div>
              <div class="character-grid">
                ${this.characters?.map(character => this.renderCharacterCard(character))}
              </div>
            </section>
          `
        }
      </main>

      ${this.renderModal()}
      ${this.renderFavoritesModal()}
    `;
  }
}

customElements.define("home-page", HomePage);
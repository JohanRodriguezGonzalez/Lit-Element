import { css } from 'lit-element';

const homePageStyles = css`
  :host {
    display: block;
    font-family: system-ui, -apple-system, sans-serif;
    line-height: 1.6;
    --primary-color: #007bff;
    --success-color: #28a745;
    --danger-color: #dc3545;
    --light-bg: #f8f9fa;
    --border-color: #dee2e6;
    --text-color: #343a40;
    --muted-color: #6c757d;
  }

  * {
    box-sizing: border-box;
  }

  header {
    background: var(--light-bg);
    padding: 2rem;
    text-align: center;
    border-bottom: 2px solid var(--border-color);
    margin-bottom: 2rem;
  }

  header img {
    max-width: 200px;
    height: auto;
    margin-bottom: 1rem;
    border-radius: 8px;
  }

  header h1 {
    color: var(--text-color);
    margin: 0;
    font-size: 2.5rem;
    font-weight: bold;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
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
    border: 1px solid var(--border-color);
  }

  section h1 {
    color: var(--muted-color);
    font-size: 1.5rem;
    margin-bottom: 1rem;
    border-bottom: 2px solid var(--primary-color);
    padding-bottom: 0.5rem;
  }

  ul {
    list-style: none;
    padding: 0;
  }

  li {
    background: var(--light-bg);
    margin-bottom: 0.75rem;
    padding: 1rem;
    border-left: 4px solid var(--primary-color);
    border-radius: 0 4px 4px 0;
    transition: all 0.2s ease;
  }

  li:hover {
    background: #e9ecef;
    transform: translateX(5px);
  }

  li:last-child {
    margin-bottom: 0;
  }

  a {
    color: var(--primary-color);
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s ease;
  }

  a:hover {
    color: #0056b3;
    text-decoration: underline;
  }

  .loading {
    text-align: center;
    padding: 3rem;
    font-size: 1.1rem;
    color: var(--muted-color);
  }

  .loading::after {
    content: '...';
    animation: dots 1.5s steps(5, end) infinite;
  }

  @keyframes dots {
    0%, 20% {
      color: rgba(0,0,0,0);
      text-shadow:
        .25em 0 0 rgba(0,0,0,0),
        .5em 0 0 rgba(0,0,0,0);
    }
    40% {
      color: var(--muted-color);
      text-shadow:
        .25em 0 0 rgba(0,0,0,0),
        .5em 0 0 rgba(0,0,0,0);
    }
    60% {
      text-shadow:
        .25em 0 0 var(--muted-color),
        .5em 0 0 rgba(0,0,0,0);
    }
    80%, 100% {
      text-shadow:
        .25em 0 0 var(--muted-color),
        .5em 0 0 var(--muted-color);
    }
  }

  .characters-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .characters-header h1 {
    margin: 0;
    border: none;
    padding: 0;
  }

  .favorites-counter {
    background: var(--primary-color);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .favorites-counter::before {
    content: '❤️';
  }

  @media (max-width: 768px) {
    header {
      padding: 1.5rem 1rem;
    }
    
    header h1 {
      font-size: 2rem;
    }
    
    section {
      padding: 1.5rem;
      margin-bottom: 1.5rem;
    }
    
    .characters-header {
      flex-direction: column;
      align-items: stretch;
      text-align: center;
    }
    
    .favorites-counter {
      justify-content: center;
    }
  }

  @media (max-width: 480px) {
    header h1 {
      font-size: 1.5rem;
    }
    
    section {
      padding: 1rem;
    }
    
    li {
      padding: 0.75rem;
    }
  }
`;

export default homePageStyles;
const GOOGLE_BOOKS_API_BASE = 'https://www.googleapis.com/books/v1';

export const googleBooksApi = {
  // Buscar libros por término de búsqueda
  async searchBooks(query, maxResults = 20) {
    try {
      const response = await fetch(
        `${GOOGLE_BOOKS_API_BASE}/volumes?q=${encodeURIComponent(query)}&maxResults=${maxResults}&key=AIzaSyBxGJLOzz_IN9XGaPYGQ7uJ77Adkqkq0Sg`
      );
      
      if (!response.ok) {
        throw new Error('Error en la búsqueda de libros');
      }
      
      const data = await response.json();
      return this.formatSearchResults(data.items || []);
    } catch (error) {
      console.error('Error buscando libros:', error);
      return [];
    }
  },

  // Obtener detalles de un libro específico
  async getBookDetails(bookId) {
    try {
      const response = await fetch(
        `${GOOGLE_BOOKS_API_BASE}/volumes/${bookId}?key=AIzaSyBxGJLOzz_IN9XGaPYGQ7uJ77Adkqkq0Sg`
      );
      
      if (!response.ok) {
        throw new Error('Error obteniendo detalles del libro');
      }
      
      const data = await response.json();
      return this.formatBookDetails(data);
    } catch (error) {
      console.error('Error obteniendo detalles del libro:', error);
      return null;
    }
  },

  // Buscar libros por categoría
  async searchBooksByCategory(category, maxResults = 15) {
    try {
      const response = await fetch(
        `${GOOGLE_BOOKS_API_BASE}/volumes?q=subject:${encodeURIComponent(category)}&maxResults=${maxResults}&key=AIzaSyBxGJLOzz_IN9XGaPYGQ7uJ77Adkqkq0Sg`
      );
      
      if (!response.ok) {
        throw new Error('Error buscando por categoría');
      }
      
      const data = await response.json();
      return this.formatSearchResults(data.items || []);
    } catch (error) {
      console.error('Error buscando por categoría:', error);
      return [];
    }
  },

  // Formatear resultados de búsqueda
  formatSearchResults(books) {
    return books.map(book => ({
      id: book.id,
      title: book.volumeInfo.title || 'Sin título',
      author: book.volumeInfo.authors ? book.volumeInfo.authors.join(', ') : 'Autor desconocido',
      category: book.volumeInfo.categories ? book.volumeInfo.categories[0] : 'Sin categoría',
      price: this.generateRandomPrice(),
      description: book.volumeInfo.description || 'Sin descripción disponible',
      cover: book.volumeInfo.imageLinks?.thumbnail || book.volumeInfo.imageLinks?.smallThumbnail || this.getDefaultCover(),
      isbn: book.volumeInfo.industryIdentifiers?.[0]?.identifier || 'Sin ISBN',
      isFavorite: false,
      year: book.volumeInfo.publishedDate ? new Date(book.volumeInfo.publishedDate).getFullYear() : 2024,
      isNew: book.volumeInfo.publishedDate ? new Date(book.volumeInfo.publishedDate).getFullYear() >= 2024 : false,
      pageCount: book.volumeInfo.pageCount || 0,
      language: book.volumeInfo.language || 'es',
      publisher: book.volumeInfo.publisher || 'Editorial desconocida',
      rating: book.volumeInfo.averageRating || 0,
      ratingCount: book.volumeInfo.ratingsCount || 0
    }));
  },

  // Formatear detalles completos de un libro
  formatBookDetails(book) {
    return {
      id: book.id,
      title: book.volumeInfo.title || 'Sin título',
      author: book.volumeInfo.authors ? book.volumeInfo.authors.join(', ') : 'Autor desconocido',
      category: book.volumeInfo.categories ? book.volumeInfo.categories[0] : 'Sin categoría',
      price: this.generateRandomPrice(),
      description: book.volumeInfo.description || 'Sin descripción disponible',
      cover: book.volumeInfo.imageLinks?.thumbnail || book.volumeInfo.imageLinks?.smallThumbnail || this.getDefaultCover(),
      isbn: book.volumeInfo.industryIdentifiers?.[0]?.identifier || 'Sin ISBN',
      isFavorite: false,
      year: book.volumeInfo.publishedDate ? new Date(book.volumeInfo.publishedDate).getFullYear() : 2024,
      isNew: book.volumeInfo.publishedDate ? new Date(book.volumeInfo.publishedDate).getFullYear() >= 2024 : false,
      pageCount: book.volumeInfo.pageCount || 0,
      language: book.volumeInfo.language || 'es',
      publisher: book.volumeInfo.publisher || 'Editorial desconocida',
      rating: book.volumeInfo.averageRating || 0,
      ratingCount: book.volumeInfo.ratingsCount || 0,
      previewLink: book.volumeInfo.previewLink || '',
      infoLink: book.volumeInfo.infoLink || '',
      categories: book.volumeInfo.categories || [],
      authors: book.volumeInfo.authors || []
    };
  },

  // Generar precio aleatorio realista
  generateRandomPrice() {
    const prices = [9.99, 12.99, 15.99, 18.99, 19.99, 22.99, 24.99, 26.99, 29.99, 32.99, 35.99, 39.99];
    return prices[Math.floor(Math.random() * prices.length)];
  },

  // Obtener portada por defecto
  getDefaultCover() {
    const defaultCovers = [
      'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1603871165848-0aa92c869fa1?w=400&h=600&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=600&fit=crop&crop=center'
    ];
    return defaultCovers[Math.floor(Math.random() * defaultCovers.length)];
  }
};

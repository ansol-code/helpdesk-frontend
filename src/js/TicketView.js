/**
 *  Класс для отображения тикетов на странице.
 *  Он содержит методы для генерации разметки тикета.
 * */
export default class TicketView {
  constructor(ticket) {
    this.ticket = ticket;
  }

render() {
    const { id, name, status, created } = this.ticket;
    
    const date = new Date(created).toLocaleString('ru-RU', {
      day: '2-digit', month: '2-digit', year: '2-digit',
      hour: '2-digit', minute: '2-digit'
    }).replace(',', '');

    const ticketEl = document.createElement('div');
    ticketEl.className = 'ticket';
    ticketEl.dataset.id = id;
    
    ticketEl.innerHTML = `
      <input type="checkbox" class="ticket-status" ${status ? 'checked' : ''}>
      <span class="ticket-name">${name}</span>
      <span class="ticket-date">${date}</span>
      <button class="ticket-edit" type="button">✎</button>
      <button class="ticket-delete" type="button">✕</button>
      <div class="ticket-description hidden"></div>
    `;

    return ticketEl;
  }
}

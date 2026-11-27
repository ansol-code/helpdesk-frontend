import TicketService from "./TicketService";
import TicketView from "./TicketView";
import TicketForm from "./TicketForm";

export default class HelpDesk {
  constructor(container, ticketService) {
    if (!(container instanceof HTMLElement)) {
      throw new Error("This is not HTML element!");
    }
    this.container = container;
    this.ticketService = ticketService;
    this.tickets = [];
    this.editingId = null; 
    this.editingTicket = null;

    this.form = new TicketForm();
    this.form.render();
  }

  init() {
    this.renderLayout();
    this.loadTickets();

    this.container.querySelector(".btn-add").addEventListener("click", () => {
      this.editingId = null;
      this.editingTicket = null;
      this.form.show("Добавить тикет");
    });

    const saveBtn = this.form.element.querySelector(".btn-save");
    saveBtn.addEventListener("click", () => {
      const data = this.form.getData();
      
      if (!data.name) {
        alert("Введите краткое описание!");
        return;
      }

      if (this.editingId) {

        const updatedData = {
          name: data.name,
          description: data.description,
          status: this.editingTicket.status,
        };

        this.ticketService.update(this.editingId, updatedData, (err) => {
          if (err) {
            console.error("Ошибка обновления:", err);
            return;
          }
          this.form.hide();
          this.loadTickets();
        });
      } else {

        const newTicketData = {
          ...data,
          status: false,
        };  

        this.ticketService.create(newTicketData, (err) => {
          if (err) {
            console.error("Ошибка создания:", err);
            return;
          }
          this.form.hide();
          this.loadTickets();
        });
      }
    });
  }

  renderLayout() {
    this.container.innerHTML = `
      <div class="helpdesk">
        <button class="btn-add" type="button">Add ticket</button>
        <div class="tickets-list"></div>
      </div>
    `;
    this.listEl = this.container.querySelector(".tickets-list");
  }

  loadTickets() {
    this.ticketService.list((err, data) => {
      if (err) {
        console.error("Ошибка загрузки тикетов:", err);
        return;
      }
      this.tickets = data;
      this.renderTickets();
    });
  }

  renderTickets() {
    this.listEl.innerHTML = "";

    this.tickets.forEach((ticket) => {
      const view = new TicketView(ticket);
      const ticketElement = view.render();

      const nameEl = ticketElement.querySelector(".ticket-name");
      nameEl.addEventListener("click", () => {
        this.toggleDescription(ticketElement, ticket.id);
      });

      const deleteBtn = ticketElement.querySelector(".ticket-delete");
      deleteBtn.addEventListener("click", () => {
        if (confirm("Удалить тикет?")) {
          this.ticketService.delete(ticket.id, (err) => {
            if (err) {
              console.error("Ошибка удаления:", err);
              return;
            }
            this.loadTickets();
          });
        }
      });

      const editBtn = ticketElement.querySelector(".ticket-edit");
      editBtn.addEventListener("click", () => {
        this.openEditForm(ticket);
      });

      const checkbox = ticketElement.querySelector(".ticket-status");
      checkbox.addEventListener("change", () => {
        this.toggleStatus(ticket, checkbox.checked);
      });

      this.listEl.appendChild(ticketElement);
    });
  }

  openEditForm(ticket) {
    this.editingId = ticket.id;
    this.editingTicket = ticket;

    this.ticketService.get(ticket.id, (err, data) => {
      if (err) {
        console.error("Ошибка получения данных тикета:", err);
        return;
      }
      
      this.form.element.querySelector(".input-name").value = data.name;
      this.form.element.querySelector(".input-description").value = data.description || "";
      
      this.form.show("Редактировать тикет");
    });
  }

  toggleStatus(ticket, checked) {
    this.ticketService.get(ticket.id, (err, data) => {
      if (err) {
        console.error("Ошибка получения данных:", err);
        return;
      }
      
      const updatedData = {
        name: data.name,
        description: data.description,
        status: checked,
      };

      this.ticketService.update(ticket.id, updatedData, (err) => {
        if (err) {
          console.error("Ошибка обновления статуса:", err);
          return;
        }
        this.loadTickets(); 
      });
    });
  }

  toggleDescription(ticketElement, id) {
    const descEl = ticketElement.querySelector(".ticket-description");

    if (!descEl.classList.contains("hidden")) {
      descEl.classList.add("hidden");
      return;
    }

    this.ticketService.get(id, (err, data) => {
      if (err) {
        console.error("Ошибка получения описания:", err);
        return;
      }
      descEl.textContent = data.description || "(Нет описания)";
      descEl.classList.remove("hidden");
    });
  }
}
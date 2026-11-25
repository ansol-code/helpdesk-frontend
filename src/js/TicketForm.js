/**
 *  Класс для создания формы создания нового тикета
 * */
export default class TicketForm {
  constructor() {
    this.element = null;
  }

  render() {
   
    const modal = document.createElement("div");
    modal.className = "modal-overlay hidden";

    modal.innerHTML = `
      <div class="modal">
        <h3 class="modal-title">Добавить тикет</h3>
        
        <label class="modal-label">
          Краткое описание
          <input type="text" class="input-name" name="name">
        </label>
        
        <label class="modal-label">
          Подробное описание
          <textarea class="input-description" name="description" rows="4"></textarea>
        </label>
        
        <div class="modal-actions">
          <button type="button" class="btn-cancel">Отмена</button>
          <button type="button" class="btn-save">ОК</button>
        </div>
      </div>
    `;

    this.element = modal;
    document.body.appendChild(modal);

    modal.querySelector(".btn-cancel").addEventListener("click", () => {
      this.hide();
    });

    return modal;
  }

  show(title = "Добавить тикет") {
    this.element.querySelector(".modal-title").textContent = title;
    this.element.classList.remove("hidden");
  }

  hide() {
    this.element.classList.add("hidden");
    this.element.querySelector(".input-name").value = "";
    this.element.querySelector(".input-description").value = "";
  }

   getData() {
    return {
      name: this.element.querySelector(".input-name").value.trim(),
      description: this.element.querySelector(".input-description").value.trim(),
      status: false, 
    };
  }
}

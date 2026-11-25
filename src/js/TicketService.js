/**
 *  Класс для связи с сервером.
 *  Содержит методы для отправки запросов на сервер и получения ответов
 * */
import createRequest from "./api/createRequest";

const BASE_URL = "http://localhost:7070";

export default class TicketService {
  list(callback) {
    createRequest({ url: `${BASE_URL}/?method=allTickets`}, callback);
  }

  get(id, callback) {
    createRequest({ url: `${BASE_URL}/?method=ticketById&id=${id}`}, callback);
  }

  create(data, callback) {
    createRequest(
      {
        url: `${BASE_URL}/?method=createTicket`,
        method: "POST",
        body: data,
      },
      callback
    );
  }

  update(id, data, callback) {
    createRequest(
      {
        url: `${BASE_URL}/?method=updateById&id=${id}`,
        method: "POST",
        body: data,
      },
      callback
    );
  }

  delete(id, callback) {
    createRequest({ url: `${BASE_URL}/?method=deleteById&id=${id}`}, callback);
  }
}

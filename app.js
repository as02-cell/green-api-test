// GREEN-API test page: getSettings, getStateInstance, sendMessage, sendFileByUrl.
// Request format: {apiUrl}/waInstance{idInstance}/{method}/{apiTokenInstance}

(function () {
  const $ = (id) => document.getElementById(id);
  const output = $("response");

  function show(data) {
    output.value = typeof data === "string" ? data : JSON.stringify(data, null, 2);
  }

  function credentials() {
    const idInstance = $("idInstance").value.trim();
    const apiTokenInstance = $("apiTokenInstance").value.trim();
    const apiUrl = ($("apiUrl").value.trim() || "https://api.greenapi.com").replace(/\/+$/, "");

    if (!idInstance || !apiTokenInstance) {
      throw new Error("Заполните idInstance и ApiTokenInstance.");
    }
    if (!/^\d+$/.test(idInstance)) {
      throw new Error("idInstance должен состоять только из цифр.");
    }
    return { idInstance, apiTokenInstance, apiUrl };
  }

  // "+7 777 123-45-67" -> "77771234567@c.us"; a ready chatId (…@c.us / …@g.us) is kept as is.
  function toChatId(raw) {
    const value = raw.trim();
    if (!value) throw new Error("Укажите номер телефона получателя.");
    if (value.includes("@")) return value;
    const digits = value.replace(/\D/g, "");
    if (digits.length < 10) throw new Error("Номер телефона указан неверно: нужен номер с кодом страны, например 77771234567.");
    return digits + "@c.us";
  }

  function fileNameFromUrl(url) {
    try {
      const name = decodeURIComponent(new URL(url).pathname.split("/").pop());
      return name && name.includes(".") ? name : "file";
    } catch (e) {
      throw new Error("Ссылка на файл указана неверно.");
    }
  }

  async function callMethod(method, httpMethod, body) {
    const { idInstance, apiTokenInstance, apiUrl } = credentials();
    const url = `${apiUrl}/waInstance${idInstance}/${method}/${apiTokenInstance}`;
    const options = { method: httpMethod, headers: {} };
    if (body) {
      options.headers["Content-Type"] = "application/json";
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);
    const text = await response.text();
    let data;
    try { data = text ? JSON.parse(text) : {}; } catch (e) { data = text; }

    if (!response.ok) {
      return { status: response.status, statusText: response.statusText, response: data };
    }
    return data;
  }

  function bind(buttonId, handler) {
    const button = $(buttonId);
    button.addEventListener("click", async () => {
      button.disabled = true;
      show("Запрос выполняется…");
      try {
        show(await handler());
      } catch (err) {
        show({ error: err.message || String(err) });
      } finally {
        button.disabled = false;
      }
    });
  }

  bind("btnGetSettings", () => callMethod("getSettings", "GET"));

  bind("btnGetStateInstance", () => callMethod("getStateInstance", "GET"));

  bind("btnSendMessage", () => {
    const message = $("msgText").value;
    if (!message.trim()) throw new Error("Введите текст сообщения.");
    return callMethod("sendMessage", "POST", {
      chatId: toChatId($("msgPhone").value),
      message
    });
  });

  bind("btnSendFileByUrl", () => {
    const urlFile = $("fileUrl").value.trim();
    if (!urlFile) throw new Error("Укажите ссылку на файл.");
    return callMethod("sendFileByUrl", "POST", {
      chatId: toChatId($("filePhone").value),
      urlFile,
      fileName: fileNameFromUrl(urlFile)
    });
  });
})();

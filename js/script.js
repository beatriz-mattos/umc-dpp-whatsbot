const mensagensIniciais = [
  { mensagem: "Olá! Essa é a nossa apresentação do WhatsBot Web!", hora: "10:30", sent: true },
  { mensagem: "Opa, legal, e como funciona?", hora: "10:31", sent: false },
  { mensagem: "É uma aplicação que usa jQuery, AJAX e JSON para demonstrar as funcionalidades! 😍", hora: "10:32", sent: true },
  { mensagem: "Muito interessante! E as mensagens ficam salvas?", hora: "10:33", sent: false },
  { mensagem: "Sim! Uso localStorage para manter as mensagens mesmo após refresh da página. 🔥", hora: "10:34", sent: true },
  { mensagem: "Perfeito! Agora teste enviando algumas mensagens.", hora: "10:35", sent: false }
];

$(document).ready(function () {
  const CHAT_BODY = $("#chat-body");
  let mensagens = JSON.parse(localStorage.getItem("mensagens")) || mensagensIniciais.slice();
  let respostasJSON = [];
  const fallback = [
    "Desculpa, não consegui carregar respostas externas — mas sigo respondendo!",
    "Ainda sem respostas externas, vou responder do fallback."
  ];


  function renderMensagens() {
    CHAT_BODY.empty();
    mensagens.forEach(m => {
      const div = $("<div>")
        .addClass("message")
        .addClass(m.sent ? "sent" : "received")
        .html(`${m.mensagem}<div class="time">${m.hora}</div>`);
      CHAT_BODY.append(div);
    });
    CHAT_BODY.scrollTop(CHAT_BODY[0].scrollHeight);
  }

  function salvarMensagens() {
    localStorage.setItem("mensagens", JSON.stringify(mensagens));
  }

  function carregarRespostas() {
    $.ajax({
      url: "data/respostas.json",
      method: "GET",
      dataType: "json",
      cache: false,
      success: function (data) {
        if (data && data.respostas && Array.isArray(data.respostas)) {
          respostasJSON = data.respostas;
          console.info("respostas.json carregado, frases:", respostasJSON.length);
        } else {
          console.warn("respostas.json carregado mas sem campo 'respostas'.");
          respostasJSON = fallback.slice();
        }
      },
      error: function (xhr, status, err) {
        console.warn("Erro ao carregar data/respostas.json -> fallback ativado.", status, err);
        respostasJSON = fallback.slice();
      }
    });
  }


  carregarRespostas();
  renderMensagens();


  function enviarMensagem() {
    const texto = $("#message-input").val().trim();
    if (!texto) return;

    const hora = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    mensagens.push({ mensagem: texto, hora: hora, sent: true });
    salvarMensagens();
    renderMensagens();
    $("#message-input").val("");

    setTimeout(function () {
      const pool = respostasJSON.length ? respostasJSON : fallback;
      const msgResp = pool[Math.floor(Math.random() * pool.length)];
      const hora2 = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      mensagens.push({ mensagem: msgResp, hora: hora2, sent: false });
      salvarMensagens();
      renderMensagens();
    }, 900);
  }

  $("#send-btn").off("click").on("click", enviarMensagem);
  $("#message-input").off("keypress").on("keypress", function (e) {
    if (e.which === 13) {
      enviarMensagem();
      return false;
    }
  });

  $(".menu-dots").off("click").on("click", function (e) {
    e.stopPropagation();
    $(".menu-content").toggle();
  });

  $(".menu-content").off("click").on("click", function (e) {
    e.stopPropagation();
  });

  $(document).off("click").on("click", function () {
    $(".menu-content").hide();
  });

  $("#clear-chat").off("click").on("click", function () {
    mensagens = mensagensIniciais.slice();
    salvarMensagens();
    renderMensagens();
    $(".menu-content").hide();
  });
});

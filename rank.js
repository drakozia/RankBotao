const banco = supabase.createClient(
  "https://cuzxexdyvgdpcqlinygo.supabase.co",
  "sb_publishable_NQqXdDPgngWpo91W8KYJbg_xAeDXJu1",
);

let token = localStorage.getItem("token");
let pendentes = 0;
const el = (id) => document.getElementById(id);

async function atualizar() {
  const { data, error } = await banco.rpc("ver_ranking", { p_token: token });
  if (error) return console.error(error);

  el("lista").replaceChildren(
    ...data.top.map((j) => {
      const item = document.createElement("li");
      item.textContent = `${j.nome}: ${j.cliques}`;
      return item;
    }),
  );

  el("cadastro").hidden = !!data.eu;
  el("eu").textContent = data.eu
    ? `${data.eu.nome}, você está em ${data.eu.posicao}º com ${data.eu.cliques} cliques`
    : "Entre para contar seus cliques";
}

el("entrar").addEventListener("click", async () => {
  const { data, error } = await banco.rpc("cadastrar", {
    p_nome: el("nome").value.trim(),
  });
  if (error) {
    el("aviso").textContent =
      error.code === "23505"
        ? "Esse nome já existe."
        : "Use de 3 a 15 letras, números ou _";
    return;
  }
  token = data;
  localStorage.setItem("token", token);
  atualizar();
});

el("botao").addEventListener("click", () => {
  if (token) pendentes++;
});

// Envia os cliques e atualiza o ranking a cada 2 segundos
setInterval(async () => {
  const qtd = Math.min(pendentes, 30);
  if (qtd > 0) {
    const { data } = await banco.rpc("clicar", { p_token: token, p_qtd: qtd });
    if (data) pendentes -= qtd;
  }
  atualizar();
}, 2000);

atualizar();

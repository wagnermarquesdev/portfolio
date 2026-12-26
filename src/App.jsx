const asset = (name) => window.embeddedImages?.[name] || "img/" + name;
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  PanelsTopLeft,
  ListFilter,
  Store,
  ShoppingBag,
  Box,
  FlaskConical,
  UserRound,
  Layers,
  Gamepad2,
  Code2,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
  Globe,
  Blocks,
  Settings2,
  ChartColumn,
  Mail,
  ExternalLink,
  BriefcaseBusiness,
  ArrowLeft,
} from "lucide-react";
const d = window.portfolio;
const tools = {
  React: "React",
  Typescript: "TypeScript",
  Nodedotjs: "Node.js",
  Postgresql: "PostgreSQL",
  Python: "Python",
  Unity: "Unity",
  Godotengine: "Godot",
  Blender: "Blender",
};
const socialIcons = {
  linkedin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  email: () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x={2} y={4} width={20} height={16} rx={2} />
      <path d="m22 7-10 6L2 7" />
    </svg>
  ),
  github: () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  ),
  instagram: () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.03.084c-1.277.06-2.149.264-2.91.563a5.9 5.9 0 0 0-2.124 1.388 5.9 5.9 0 0 0-1.38 2.127C.321 4.926.12 5.8.064 7.076s-.069 1.688-.063 4.947.021 3.667.083 4.947c.061 1.277.264 2.149.563 2.911.308.789.72 1.457 1.388 2.123a5.9 5.9 0 0 0 2.129 1.38c.763.295 1.636.496 2.913.552 1.278.056 1.689.069 4.947.063s3.668-.021 4.947-.082c1.28-.06 2.147-.265 2.91-.563a5.9 5.9 0 0 0 2.123-1.388 5.9 5.9 0 0 0 1.38-2.129c.295-.763.496-1.636.551-2.912.056-1.28.07-1.69.063-4.948-.006-3.258-.02-3.667-.081-4.947-.06-1.28-.264-2.148-.564-2.911a5.9 5.9 0 0 0-1.387-2.123 5.86 5.86 0 0 0-2.128-1.38C19.074.322 18.202.12 16.924.066 15.647.009 15.236-.006 11.977 0S8.31.021 7.03.084m.14 21.693c-1.17-.05-1.805-.245-2.228-.408a3.7 3.7 0 0 1-1.382-.895 3.7 3.7 0 0 1-.9-1.378c-.165-.423-.363-1.058-.417-2.228-.06-1.264-.072-1.644-.08-4.848-.006-3.204.006-3.583.061-4.848.05-1.169.246-1.805.408-2.228.216-.561.477-.96.895-1.382a3.7 3.7 0 0 1 1.379-.9c.423-.165 1.057-.361 2.227-.417 1.265-.06 1.644-.072 4.848-.08 3.203-.006 3.583.006 4.85.062 1.168.05 1.804.244 2.227.408.56.216.96.475 1.382.895s.681.817.9 1.378c.165.422.362 1.056.417 2.227.06 1.265.074 1.645.08 4.848.005 3.203-.006 3.583-.061 4.848-.051 1.17-.245 1.805-.408 2.23-.216.56-.477.96-.896 1.38a3.7 3.7 0 0 1-1.378.9c-.422.165-1.058.362-2.226.418-1.266.06-1.645.072-4.85.079s-3.582-.006-4.848-.06m9.783-16.192a1.44 1.44 0 1 0 1.437-1.442 1.44 1.44 0 0 0-1.437 1.442M5.839 12.012a6.161 6.161 0 1 0 12.323-.024 6.162 6.162 0 0 0-12.323.024M8 12.008A4 4 0 1 1 12.008 16 4 4 0 0 1 8 12.008" />
    </svg>
  ),
  whatsapp: () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52s.198-.298.298-.497c.099-.198.05-.371-.025-.52s-.669-1.612-.916-2.207c-.242-.579-.487-.5-.669-.51a13 13 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074s2.096 3.2 5.077 4.487c.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413s.248-1.289.173-1.413c-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.9 11.9 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413" />
    </svg>
  ),
};
const contacts = Object.entries(d.contato)
  .filter(([, v]) => v.trim())
  .map(([k, v]) => [
    {
      github: "GitHub",
      linkedin: "LinkedIn",
      instagram: "Instagram",
      email: "E-mail",
      itchio: "itch.io",
      whatsapp: "WhatsApp",
      curriculo: "Baixar currículo",
    }[k],
    k === "email"
      ? "mailto:" + v
      : k === "whatsapp"
        ? "https://wa.me/" + v.replace(/\D/g, "")
        : v,
    k,
  ]);
const types = {
  Todos: Layers,
  Jogos: Gamepad2,
  Ferramentas: Settings2,
  Web: Globe,
};
function Links({ items }) {
  return items?.length ? (
    <div className="links">
      {items.map(([label, url, kind]) =>
        socialIcons[kind] ? (
          <a
            key={url}
            href={url}
            target="_blank"
            rel="noreferrer"
            className={"ico " + kind}
            aria-label={label}
            title={label}
          >
            {socialIcons[kind]()}
          </a>
        ) : (
          <a key={url} href={url} target="_blank" rel="noreferrer">
            {label}
            <ArrowUpRight />
          </a>
        ),
      )}
    </div>
  ) : null;
}
function Profile({ show }) {
  return (
    <aside>
      <div className="panel profile">
        <div className="sky" />
        <div className="pad">
          <img className="avatar" src={asset(d.foto)} alt={d.nome} />
          <h1>{d.nome}</h1>
          <strong className="role">{d.cargo}</strong>
          <span className="location">
            <MapPin />
            {d.local}
          </span>
          <p>{d.bio}</p>
          <div className="specialties">
            {[
              [Layers, "Full-Stack"],
              [PanelsTopLeft, "UX/UI"],
              [Code2, "Web Design"],
              [Gamepad2, "Game Design"],
            ].map(([I, n]) => (
              <span key={n}>
                <I />
                {n}
              </span>
            ))}
          </div>
          <button className="about" onClick={() => show("Sobre")}>
            <UserRound />
            Mais sobre mim
            <ArrowUpRight />
          </button>
          <Links items={contacts} />
        </div>
      </div>
      <div className="panel stack">
        <h3>
          <Layers />
          Tecnologias
        </h3>
        <div className="tech">
          {Object.entries(tools).map(([file, n]) => (
            <span key={file} title={n}>
              <img src={asset(file + ".svg")} alt={n} />
              <small>{n}</small>
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}
function Vitrine({ p }) {
  const icons = [Search, ListFilter, Store];
  return (
    <section className="flow" aria-label="Como funciona a vitrine">
      <div className="shop">
        <ShoppingBag /> Mais uma compra
      </div>
      <h3>Como funciona a vitrine?</h3>
      <ol>
        {p.etapas.map(([title, desc], idx) => {
          const Icon = icons[idx];
          return (
            <li key={title}>
              <div>
                <Icon />
                <small>0{idx + 1}</small>
              </div>
              <strong>{title}</strong>
              <p>{desc}</p>
            </li>
          );
        })}
      </ol>
      <small>Copyright Wagner Marques | Crimson Genesis Studio</small>
    </section>
  );
}
function Art({ p }) {
  const beat = p.id === "beat",
    c = p.capa;
  return (
    <div className={"art " + p.id}>
      <div>
        {c ? <ChartColumn /> : beat ? <Blocks /> : <Settings2 />}
        <b>{p.nome}</b>
        <small>
          {c ? c.titulo : beat ? "Arquitetura da engine" : "Exemplo de configuração"}
        </small>
        {(c
          ? c.linhas
          : beat
          ? [
              "Mapas, eventos e combate",
              "Plugins e scripts",
              "Renderização com PixiJS",
              "Aplicativo em Tauri",
            ]
          : [
              "Tipo · Arma",
              "Nome · Espada simples",
              "Raridade · Rara",
              "Força +12   /   Crítico +4%",
            ]
        ).map((x) => (
          <span key={x}>{x}</span>
        ))}
      </div>
    </div>
  );
}
function App() {
  const [section, show] = useState("Projetos"),
    [filter, setFilter] = useState("Todos"),
    [id, setId] = useState(d.projetos[0].id),
    [i, setI] = useState(0),
    [modal, open] = useState("");
  const dialog = useRef(),
    strip = useRef(),
    touch = useRef();
  const list = d.projetos.filter(
      (x) => filter === "Todos" || x.grupo.includes(filter),
    ),
    p = list.find((x) => x.id === id) || list[0],
    n = p.fotos.length;
  function pick(x) {
    const panel = document.querySelector(".projects");
    if (panel && panel.getBoundingClientRect().top < -80)
      panel.scrollIntoView({ block: "start" });
    setId(x.id);
    setI(0);
  }
  function change(f) {
    setFilter(f);
    pick(d.projetos.find((x) => f === "Todos" || x.grupo.includes(f)));
  }
  function move(dir) {
    if (n) setI((v) => (v + dir + n) % n);
  }
  function page(s) {
    show(s);
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    const el = dialog.current;
    if (modal) {
      el.showModal();
      el.scrollTop = 0;
    } else el.close();
  }, [modal]);
  useEffect(() => {
    const a = strip.current?.querySelector("[aria-pressed=true]");
    if (a) {
      const el = strip.current;
      el.scrollLeft = a.offsetLeft - (el.clientWidth - a.offsetWidth) / 2;
    }
  }, [p.id, section]);
  const gestures = {
    onTouchStart: (e) => (touch.current = e.touches[0]),
    onTouchEnd: (e) => {
      let a = touch.current,
        b = e.changedTouches[0];
      if (
        a &&
        Math.abs(b.clientX - a.clientX) >
          Math.max(45, Math.abs(b.clientY - a.clientY))
      )
        move(b.clientX < a.clientX ? 1 : -1);
    },
    onKeyDown: (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        move(e.key === "ArrowRight" ? 1 : -1);
      }
    },
  };
  const arrows =
    n > 1 &&
    [-1, 1].map((dir) => (
      <button
        key={dir}
        aria-label={dir < 0 ? "Imagem anterior" : "Próxima imagem"}
        className={"round " + (dir < 0 ? "prev" : "next")}
        onClick={() => move(dir)}
      >
        {dir < 0 ? <ChevronLeft /> : <ChevronRight />}
      </button>
    ));
  const image = n > 0 && (
    <img
      src={asset(p.fotos[i][0])}
      alt={p.nome + " · " + p.fotos[i][1]}
      draggable="false"
    />
  );
  return (
    <>
      <header>
        <div className="wrap top">
          <button
            className="brand"
            aria-label="Início"
            onClick={() => {
              page("Projetos");
              change("Todos");
              window.scrollTo(0, 0);
            }}
          >
            <img src={asset("coruja.png")} alt="" />
            WM<span>.dev</span>
          </button>
          <nav>
            {[
              ["Projetos", BriefcaseBusiness],
              ["Laboratório", FlaskConical],
              ["Sobre", UserRound],
            ].map(([s, I]) => (
              <button
                key={s}
                aria-current={section === s ? "page" : undefined}
                onClick={() => {
                  page(s);
                  if (
                    s === "Projetos" &&
                    matchMedia("(max-width:820px)").matches
                  )
                    requestAnimationFrame(() =>
                      document.querySelector(".projects")?.scrollIntoView(),
                    );
                }}
              >
                <I />
                {s}
              </button>
            ))}
          </nav>
          <div className="available">
            <i />
            {d.disponibilidade}
          </div>
        </div>
      </header>
      <main className="wrap">
        <Profile show={page} />
        {section === "Projetos" ? (
          <section className="projects">
            <div className="row heading">
              <h2>
                Projetos <small>{String(list.length).padStart(2, "0")}</small>
              </h2>
              <div className="filters">
                {Object.entries(types).map(([f, I]) => (
                  <button
                    key={f}
                    aria-pressed={filter === f}
                    onClick={() => change(f)}
                  >
                    <I />
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <article className="panel feature" key={p.id}>
              <div className={"hero " + p.id} {...gestures}>
                {n ? (
                  <>
                    <button
                      className="picture"
                      onClick={() => open("gallery")}
                      aria-label="Ampliar imagem"
                    >
                      {image}
                      <span className="expand">
                        <Expand />
                      </span>
                    </button>
                    {arrows}
                    {n > 1 && (
                      <div className="dots">
                        {p.fotos.map(([, t], j) => (
                          <button
                            key={t}
                            aria-label={t}
                            aria-pressed={i === j}
                            onClick={() => setI(j)}
                          />
                        ))}
                      </div>
                    )}
                  </>
                ) : p.etapas ? (
                  <Vitrine p={p} />
                ) : (
                  <Art p={p} />
                )}
                {!p.etapas && (
                  <span className="state">
                    <i />
                    {p.estado}
                  </span>
                )}
              </div>
              <div className="copy" aria-live="polite">
                <div className="row">
                  <h2>{p.nome}</h2>
                  {p.site ? (
                    <a
                      className="cta"
                      href={p.site}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Acessar o site <ArrowUpRight />
                    </a>
                  ) : p.repo ? (
                    <a
                      className="cta"
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ver projeto
                      <ArrowUpRight />
                    </a>
                  ) : (
                    <button className="cta" onClick={() => open("details")}>
                      Ver projeto
                      <ArrowUpRight />
                    </button>
                  )}
                </div>
                <p>{p.resumo}</p>
                <div className="tags">
                  {[p.tipo, ...p.tags].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <Links items={p.links} />
              </div>
            </article>
            <div className="row more">
              <h3>Explorar projetos</h3>
              <div>
                {[-1, 1].map((dir) => (
                  <button
                    key={dir}
                    disabled={list.length < 2}
                    aria-label={
                      dir < 0 ? "Projeto anterior" : "Próximo projeto"
                    }
                    onClick={() =>
                      pick(
                        list[
                          (list.indexOf(p) + dir + list.length) % list.length
                        ],
                      )
                    }
                  >
                    {dir < 0 ? <ChevronLeft /> : <ChevronRight />}
                  </button>
                ))}
              </div>
            </div>
            <div ref={strip} className="strip">
              {list.map((x) => (
                <button
                  key={x.id}
                  aria-pressed={p === x}
                  onClick={() => pick(x)}
                >
                  {x.fotos.length ? (
                    <img src={asset(x.fotos[0][0])} alt="" />
                  ) : x.site ? (
                    <ShoppingBag />
                  ) : x.capa ? (
                    <ChartColumn />
                  ) : x.id === "beat" ? (
                    <Blocks />
                  ) : (
                    <Settings2 />
                  )}
                  <span>{x.curto || x.nome}</span>
                </button>
              ))}
            </div>
          </section>
        ) : (
          <section className="panel text">
            <h2>{section === "Sobre" ? "Sobre mim" : "Laboratório"}</h2>
            {section === "Sobre" ? (
              <>
                {d.sobre.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                {Object.entries(d.habilidades).map(([k, v]) => (
                  <div key={k}>
                    <h3>{k}</h3>
                    <p>{v}</p>
                  </div>
                ))}
                <Links items={contacts} />
              </>
            ) : (
              d.lab.map(([title, desc, type, url]) => (
                <div key={title}>
                  <h3>
                    {title}
                    <small>{type}</small>
                  </h3>
                  <p>{desc}</p>
                  {url && <Links items={[["Experimentar", url]]} />}
                </div>
              ))
            )}
            <button className="about" onClick={() => page("Projetos")}>
              <ArrowLeft />
              Voltar aos projetos
            </button>
          </section>
        )}
      </main>
      <footer className="wrap">
        © {d.nome} <span>Crimson Genesis Studio</span>
      </footer>
      <dialog
        ref={dialog}
        className={modal}
        aria-label={p.nome}
        onCancel={() => open("")}
        onClick={(e) => {
          if (e.target === dialog.current) open("");
        }}
        {...gestures}
      >
        <button
          aria-label="Fechar"
          className="close round"
          onClick={() => open("")}
        >
          <X />
        </button>
        {modal === "gallery" ? (
          <figure>
            {image}
            {arrows}
            <figcaption>
              {i + 1} / {n} · {p.fotos[i]?.[1]}
            </figcaption>
          </figure>
        ) : (
          modal === "details" && (
            <div>
              <span className="role">{p.estado}</span>
              <h2>{p.nome}</h2>
              <p>{p.resumo}</p>
              <Links items={p.links} />
              {p.detalhes.map((t) => (
                <p key={t}>{t}</p>
              ))}
              <div className="grid">
                {p.fotos.map(([src, t], j) => (
                  <button
                    key={src}
                    onClick={() => {
                      setI(j);
                      open("gallery");
                    }}
                  >
                    <img src={asset(src)} alt="" />
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);

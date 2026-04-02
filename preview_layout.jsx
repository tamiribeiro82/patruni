import { useState, useEffect } from "react";

const BLUE = "#1E84BB";
const BLUE_DEEP = "#0F466E";
const ORANGE = "#F28C28";
const GRAPHITE = "#1D1D23";

const IMGS = {
  hero:      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80",
  obra:      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=900&q=80",
  cliente1:  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80",
  cliente2:  "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=120&q=80",
  cliente3:  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80",
};

const products = [
  { id:1, name:"Telha Ondulada ON 18", cat:"Telhas", badge:"Mais vendida",
    img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75",
    desc:"Telha metálica ondulada galvanizada, espessura 0,43 mm. Ideal para galpões e residências.",
    specs:["Comprimento: 1,8m a 6m","Largura útil: 820 mm","Esp.: 0,43 / 0,50 mm","Garantia: 5 anos"] },
  { id:2, name:"Telha Trapezoidal TP 40", cat:"Telhas", badge:"Industrial",
    img:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=75",
    desc:"Perfil trapezoidal de alta resistência para coberturas de grandes vãos industriais.",
    specs:["Comprimento: 2m a 12m","Largura útil: 900 mm","Esp.: 0,50 / 0,65 mm","Aço ASTM A653"] },
  { id:3, name:"Telha Sanduíche SW 50", cat:"Telhas", badge:"Destaque",
    img:"https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=75",
    desc:"Painel sanduíche com núcleo EPS para máximo isolamento térmico e acústico.",
    specs:["Espessura: 50 / 75 / 100 mm","Isola até 30°C","Leve: 12 kg/m²","NBR 7008"] },
  { id:4, name:"Calha Quadrada 200mm", cat:"Calhas", badge:"",
    img:"https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=75",
    desc:"Calha galvanizada com alta capacidade de escoamento para telhados residenciais.",
    specs:["Largura: 200 mm","Profundidade: 120 mm","Esp.: 0,50 mm","Comprimento: 3m"] },
  { id:5, name:"Painel EPS 50mm", cat:"Isolamento", badge:"Novo",
    img:"https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=75",
    desc:"Painel termoacústico com faces em aço e núcleo expandido. Alta eficiência energética.",
    specs:["EPS 16 kg/m³","Redução 40 dB","ABNT NBR 15220","Fácil instalação"] },
  { id:6, name:"Cumeeira Universal", cat:"Auxiliares", badge:"",
    img:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=75",
    desc:"Cumeeira articulada galvanizada, compatível com todos os perfis de telha metálica.",
    specs:["Ângulo: 90° a 150°","Comprimento: 2m","Galvanização: Z275","Pré-pintado"] },
];

const categories = [
  { slug:"Telhas", label:"Telhas Metálicas", count:12, color:BLUE, icon:"🏗️",
    img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75" },
  { slug:"Calhas", label:"Calhas e Rufos", count:8, color:ORANGE, icon:"🌊",
    img:"https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=75" },
  { slug:"Isolamento", label:"Isolamento Térmico", count:5, color:"#2D9E6B", icon:"🌡️",
    img:"https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=75" },
  { slug:"Auxiliares", label:"Acessórios e Fixação", count:14, color:"#7C3AED", icon:"🔩",
    img:"https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=75" },
];

const testimonials = [
  { name:"Carlos Menezes", role:"Construtor civil — Colombo PR", rating:5, img:IMGS.cliente1,
    text:"Trabalho com a Patruni há 6 anos. O atendimento é rápido, os produtos são de primeira e o preço sempre competitivo." },
  { name:"Ana Ferreira", role:"Arquiteta — Curitiba PR", rating:5, img:IMGS.cliente2,
    text:"Especifiquei telhas sanduíche da Patruni em dois projetos industriais. A qualidade supera os concorrentes." },
  { name:"Ricardo Luz", role:"Mestre de obras — Pinhais PR", rating:5, img:IMGS.cliente3,
    text:"Peço pelo WhatsApp e em 24h tenho confirmação. Facilidade de compra e produto chegando no prazo. Parceiro de verdade." },
];

/* ── Nav ─────────────────────────────────────────────────────── */
function Nav({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{
      position:"fixed",top:0,left:0,right:0,zIndex:100,
      background:scrolled?"rgba(15,20,30,0.96)":"rgba(15,20,30,0.72)",
      backdropFilter:"blur(14px)",
      borderBottom:scrolled?`1px solid ${BLUE}30`:"none",
      transition:"all 0.3s",padding:"0 5%",
      display:"flex",alignItems:"center",justifyContent:"space-between",height:68,
    }}>
      <div style={{display:"flex",alignItems:"center",gap:11,cursor:"pointer"}} onClick={()=>setPage("Home")}>
        <div style={{
          width:40,height:40,borderRadius:8,
          background:`linear-gradient(135deg,${BLUE},${BLUE_DEEP})`,
          display:"flex",alignItems:"center",justifyContent:"center",
          fontWeight:900,fontSize:15,color:"white",boxShadow:`0 0 18px ${BLUE}55`,
        }}>PA</div>
        <div>
          <div style={{color:"white",fontWeight:800,fontSize:16,letterSpacing:1.5,lineHeight:1}}>PATRUNI AÇOS</div>
          <div style={{color:`${BLUE}99`,fontSize:9,letterSpacing:2.5,marginTop:3}}>DISTRIBUIDORA OFICIAL</div>
        </div>
      </div>
      <div style={{display:"flex",gap:2}}>
        {["Home","Produtos","Sobre","Contato"].map(l=>(
          <button key={l} onClick={()=>setPage(l)} style={{
            background:page===l?`${BLUE}20`:"transparent",
            border:page===l?`1px solid ${BLUE}44`:"1px solid transparent",
            color:page===l?BLUE:"rgba(195,215,235,0.82)",
            padding:"8px 18px",borderRadius:8,cursor:"pointer",
            fontSize:13,fontWeight:page===l?700:500,transition:"all 0.2s",
          }}>{l}</button>
        ))}
      </div>
      <a href="https://wa.me/554133676060" style={{
        background:"linear-gradient(135deg,#25D366,#128C7E)",
        color:"white",padding:"10px 20px",borderRadius:9,
        textDecoration:"none",fontWeight:700,fontSize:13,
        display:"flex",alignItems:"center",gap:7,
        boxShadow:"0 4px 18px #25D36655",
      }}>💬 WhatsApp</a>
    </nav>
  );
}

/* ── Product Card ────────────────────────────────────────────── */
function ProductCard({ p, onDetail }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
      onClick={onDetail}
      style={{
        background:"white",borderRadius:16,overflow:"hidden",cursor:"pointer",
        transform:hover?"translateY(-6px)":"translateY(0)",
        boxShadow:hover?`0 24px 56px ${BLUE}22`:"0 4px 16px rgba(0,0,0,0.07)",
        transition:"all 0.3s ease",border:"1px solid #E8EFF6",
      }}
    >
      <div style={{position:"relative",overflow:"hidden",height:210}}>
        <img src={p.img} alt={p.name} style={{
          width:"100%",height:"100%",objectFit:"cover",
          transform:hover?"scale(1.08)":"scale(1)",transition:"transform 0.5s ease",
        }}/>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,0.4)0%,transparent 60%)"}}/>
        {p.badge && (
          <div style={{
            position:"absolute",top:12,left:12,
            background:p.badge==="Novo"?"#2D9E6B":p.badge==="Destaque"?ORANGE:BLUE,
            color:"white",borderRadius:999,padding:"3px 11px",fontSize:10,fontWeight:700,
          }}>{p.badge}</div>
        )}
        <div style={{
          position:"absolute",top:12,right:12,
          background:hover?`${BLUE}ee`:"rgba(0,0,0,0.45)",
          color:"white",borderRadius:999,padding:"4px 11px",fontSize:10,fontWeight:600,
          transition:"background 0.2s",
        }}>{p.cat}</div>
      </div>
      <div style={{padding:20}}>
        <h3 style={{color:GRAPHITE,fontWeight:800,fontSize:"1rem",marginBottom:7}}>{p.name}</h3>
        <p style={{color:"#6B7280",fontSize:12,lineHeight:1.6,marginBottom:14}}>{p.desc}</p>
        <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>
          {p.specs.slice(0,2).map(s=>(
            <span key={s} style={{
              background:"#EFF6FF",color:BLUE,borderRadius:6,
              padding:"2px 9px",fontSize:10,fontWeight:600,
            }}>{s}</span>
          ))}
        </div>
        <button style={{
          width:"100%",background:"linear-gradient(135deg,#25D366,#128C7E)",
          color:"white",border:"none",padding:"11px",borderRadius:10,
          cursor:"pointer",fontWeight:700,fontSize:13,
          display:"flex",alignItems:"center",justifyContent:"center",gap:7,
        }}>💬 Pedir orçamento</button>
      </div>
    </div>
  );
}

/* ── Product Modal ───────────────────────────────────────────── */
function ProductModal({ p, onClose }) {
  return (
    <div onClick={onClose} style={{
      position:"fixed",inset:0,background:"rgba(0,0,0,0.72)",zIndex:200,
      display:"flex",alignItems:"center",justifyContent:"center",padding:16,
      backdropFilter:"blur(5px)",
    }}>
      <div onClick={e=>e.stopPropagation()} style={{
        background:"white",borderRadius:20,overflow:"hidden",
        maxWidth:820,width:"100%",display:"flex",maxHeight:"88vh",overflowY:"auto",
      }}>
        <img src={p.img} alt={p.name}
          style={{width:340,objectFit:"cover",flexShrink:0,display:"block"}}/>
        <div style={{padding:36,flex:1}}>
          <button onClick={onClose} style={{
            float:"right",background:"#F1F5F9",border:"none",
            width:32,height:32,borderRadius:"50%",cursor:"pointer",fontSize:18,lineHeight:"32px",
          }}>×</button>
          <div style={{
            display:"inline-block",background:`${BLUE}18`,color:BLUE,
            borderRadius:999,padding:"4px 13px",fontSize:10,fontWeight:700,marginBottom:14,letterSpacing:1,
          }}>{p.cat}</div>
          <h2 style={{color:GRAPHITE,fontWeight:900,fontSize:"1.5rem",marginBottom:10}}>{p.name}</h2>
          <p style={{color:"#6B7280",lineHeight:1.7,marginBottom:22,fontSize:14}}>{p.desc}</p>
          <h4 style={{color:GRAPHITE,marginBottom:10,fontSize:12,fontWeight:700,letterSpacing:1}}>ESPECIFICAÇÕES TÉCNICAS</h4>
          <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:26}}>
            {p.specs.map(s=>(
              <div key={s} style={{
                display:"flex",justifyContent:"space-between",
                padding:"9px 14px",background:"#F8FAFC",borderRadius:8,fontSize:13,
              }}>
                <span style={{color:"#9CA3AF"}}>{s.split(":")[0]}</span>
                <span style={{fontWeight:700,color:GRAPHITE}}>{s.split(":")[1]}</span>
              </div>
            ))}
          </div>
          <button style={{
            width:"100%",background:"linear-gradient(135deg,#25D366,#128C7E)",
            color:"white",border:"none",padding:"14px",borderRadius:12,
            cursor:"pointer",fontWeight:700,fontSize:15,
            display:"flex",alignItems:"center",justifyContent:"center",gap:9,
            boxShadow:"0 8px 28px #25D36644",
          }}>💬 Solicitar orçamento pelo WhatsApp</button>
        </div>
      </div>
    </div>
  );
}

/* ── HOME ────────────────────────────────────────────────────── */
function HomePage({ setPage }) {
  const [activeProd, setActiveProd] = useState(null);
  const [catHover, setCatHover] = useState(null);
  return (
    <div>
      {/* HERO */}
      <section style={{position:"relative",minHeight:"100vh",display:"flex",alignItems:"center",overflow:"hidden"}}>
        <div style={{
          position:"absolute",inset:0,
          backgroundImage:`url(${IMGS.hero})`,
          backgroundSize:"cover",backgroundPosition:"center",
          filter:"brightness(0.38)",
        }}/>
        <div style={{
          position:"absolute",inset:0,
          background:`linear-gradient(130deg,${BLUE_DEEP}CC 0%,${GRAPHITE}99 55%,transparent 100%)`,
        }}/>
        <div style={{position:"relative",zIndex:1,padding:"0 8%",maxWidth:780}}>
          <div style={{
            display:"inline-flex",alignItems:"center",gap:8,
            background:`${ORANGE}20`,border:`1px solid ${ORANGE}50`,
            borderRadius:999,padding:"6px 18px",marginBottom:28,
          }}>
            <div style={{width:7,height:7,borderRadius:"50%",background:ORANGE}}/>
            <span style={{color:ORANGE,fontSize:11,fontWeight:700,letterSpacing:2.5}}>
              DISTRIBUIDORA OFICIAL — COLOMBO PR
            </span>
          </div>
          <h1 style={{
            color:"white",fontSize:"clamp(2.2rem,4.5vw,4rem)",
            fontWeight:900,lineHeight:1.08,marginBottom:22,letterSpacing:-1,
          }}>
            Cobertura que<br/>
            <span style={{
              background:`linear-gradient(90deg,${BLUE},#5BB8F0)`,
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
            }}>protege de verdade</span>
          </h1>
          <p style={{color:"rgba(195,220,240,0.85)",fontSize:"1.1rem",lineHeight:1.75,marginBottom:36,maxWidth:520}}>
            Telhas metálicas, calhas, painéis e acessórios para obras residenciais, comerciais e industriais.
            Qualidade comprovada com entrega ágil em toda a região de Curitiba.
          </p>
          <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
            <button onClick={()=>setPage("Produtos")} style={{
              background:`linear-gradient(135deg,${BLUE},${BLUE_DEEP})`,
              color:"white",padding:"14px 32px",borderRadius:11,
              border:"none",cursor:"pointer",fontSize:15,fontWeight:700,
              boxShadow:`0 8px 32px ${BLUE}50`,display:"flex",alignItems:"center",gap:9,
            }}>Ver catálogo completo →</button>
            <button onClick={()=>setPage("Contato")} style={{
              background:"rgba(255,255,255,0.09)",backdropFilter:"blur(8px)",
              color:"white",padding:"14px 32px",borderRadius:11,
              border:"1px solid rgba(255,255,255,0.22)",cursor:"pointer",fontSize:15,fontWeight:600,
            }}>Pedir orçamento</button>
          </div>
          <div style={{display:"flex",gap:36,marginTop:60,flexWrap:"wrap"}}>
            {[["10+","Anos de mercado"],["5.000+","Obras entregues"],["100%","Satisfação garantida"]].map(([n,l])=>(
              <div key={n}>
                <div style={{
                  color:"transparent",fontSize:"2.2rem",fontWeight:900,lineHeight:1,
                  background:`linear-gradient(90deg,${BLUE},#5BB8F0)`,
                  WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
                }}>{n}</div>
                <div style={{color:"rgba(170,200,225,0.65)",fontSize:12,marginTop:5,letterSpacing:0.5}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={{padding:"80px 5%",background:GRAPHITE}}>
        <div style={{textAlign:"center",marginBottom:50}}>
          <p style={{color:ORANGE,fontSize:11,fontWeight:700,letterSpacing:3,marginBottom:12}}>NOSSO CATÁLOGO</p>
          <h2 style={{color:"white",fontSize:"2.1rem",fontWeight:900,marginBottom:14}}>Soluções completas em cobertura</h2>
          <p style={{color:"rgba(155,185,210,0.75)",maxWidth:480,margin:"0 auto",lineHeight:1.65,fontSize:15}}>
            Do telhado ao acabamento — tudo em um só lugar.
          </p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:18}}>
          {categories.map(cat=>(
            <div key={cat.slug} onClick={()=>setPage("Produtos")}
              onMouseEnter={()=>setCatHover(cat.slug)} onMouseLeave={()=>setCatHover(null)}
              style={{
                position:"relative",borderRadius:18,overflow:"hidden",cursor:"pointer",aspectRatio:"3/2",
                transform:catHover===cat.slug?"scale(1.025)":"scale(1)",
                boxShadow:catHover===cat.slug?`0 20px 55px ${cat.color}55`:"0 6px 24px rgba(0,0,0,0.28)",
                transition:"all 0.32s ease",
              }}>
              <img src={cat.img} alt={cat.label} style={{
                width:"100%",height:"100%",objectFit:"cover",
                transform:catHover===cat.slug?"scale(1.1)":"scale(1)",transition:"transform 0.55s ease",
              }}/>
              <div style={{
                position:"absolute",inset:0,
                background:`linear-gradient(to top,${cat.color}F5 0%,${cat.color}55 45%,transparent 100%)`,
              }}/>
              <div style={{position:"absolute",bottom:0,left:0,right:0,padding:22}}>
                <div style={{fontSize:26,marginBottom:5}}>{cat.icon}</div>
                <div style={{color:"white",fontWeight:800,fontSize:"1.1rem"}}>{cat.label}</div>
                <div style={{color:"rgba(255,255,255,0.72)",fontSize:12,marginTop:4}}>
                  {cat.count} produtos →
                </div>
              </div>
              {catHover===cat.slug && (
                <div style={{
                  position:"absolute",top:14,right:14,
                  background:"white",color:cat.color,borderRadius:999,
                  padding:"3px 13px",fontSize:11,fontWeight:700,
                }}>Ver todos</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section style={{padding:"80px 5%",background:"#F0F4F8"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:48,flexWrap:"wrap",gap:16}}>
          <div>
            <p style={{color:BLUE,fontSize:11,fontWeight:700,letterSpacing:3,marginBottom:8}}>MAIS PEDIDOS</p>
            <h2 style={{color:GRAPHITE,fontSize:"2rem",fontWeight:900}}>Produtos em destaque</h2>
          </div>
          <button onClick={()=>setPage("Produtos")} style={{
            background:BLUE,color:"white",border:"none",
            padding:"11px 26px",borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:14,
          }}>Ver catálogo completo →</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:22}}>
          {products.slice(0,3).map(p=>(
            <ProductCard key={p.id} p={p} onDetail={()=>setActiveProd(p)}/>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section style={{padding:"80px 5%",background:GRAPHITE}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:56,alignItems:"center",maxWidth:1200,margin:"0 auto"}}>
          <div>
            <p style={{color:ORANGE,fontSize:11,fontWeight:700,letterSpacing:3,marginBottom:14}}>POR QUE ESCOLHER</p>
            <h2 style={{color:"white",fontSize:"2rem",fontWeight:900,lineHeight:1.2,marginBottom:22}}>
              A Patruni Aços é sua<br/>parceira de confiança
            </h2>
            <div style={{width:56,height:4,background:`linear-gradient(90deg,${BLUE},${ORANGE})`,borderRadius:2,marginBottom:26}}/>
            <p style={{color:"rgba(155,185,210,0.8)",lineHeight:1.75,marginBottom:30,fontSize:15}}>
              Somos especialistas em soluções de cobertura para toda a região metropolitana de Curitiba.
              Atendemos construtores, arquitetos e proprietários com o mesmo cuidado.
            </p>
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              {[
                "Produtos galvanizados com garantia de fábrica",
                "Pronta-entrega e frete para toda a região",
                "Assistência técnica especializada sem custo",
                "Condições especiais para parceiros e construtores",
              ].map(t=>(
                <div key={t} style={{display:"flex",alignItems:"center",gap:12}}>
                  <div style={{
                    width:24,height:24,borderRadius:"50%",background:`${BLUE}25`,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    color:BLUE,fontSize:13,flexShrink:0,
                  }}>✓</div>
                  <span style={{color:"rgba(195,220,240,0.88)",fontSize:14}}>{t}</span>
                </div>
              ))}
            </div>
            <button onClick={()=>setPage("Sobre")} style={{
              marginTop:30,background:"transparent",border:`2px solid ${BLUE}`,
              color:BLUE,padding:"11px 26px",borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:14,
            }}>Conheça nossa história →</button>
          </div>
          <div style={{position:"relative"}}>
            <img src={IMGS.obra} alt="Obra Patruni" style={{
              width:"100%",height:410,objectFit:"cover",borderRadius:20,display:"block",
            }}/>
            <div style={{
              position:"absolute",bottom:22,left:22,right:22,
              background:"rgba(10,16,28,0.88)",backdropFilter:"blur(14px)",
              borderRadius:12,padding:18,border:`1px solid ${BLUE}35`,
            }}>
              <div style={{
                color:"transparent",fontWeight:900,fontSize:"1.9rem",lineHeight:1,
                background:`linear-gradient(90deg,${BLUE},#5BB8F0)`,
                WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
              }}>5.000+</div>
              <div style={{color:"rgba(190,215,235,0.75)",fontSize:13,marginTop:4}}>obras entregues com excelência</div>
            </div>
            <div style={{
              position:"absolute",top:-16,right:-16,
              background:`linear-gradient(135deg,${ORANGE},#E8700A)`,
              color:"white",borderRadius:14,padding:"14px 18px",
              boxShadow:`0 10px 32px ${ORANGE}55`,
            }}>
              <div style={{fontWeight:900,fontSize:"1.6rem",lineHeight:1}}>10+</div>
              <div style={{fontSize:11,opacity:0.85}}>anos de<br/>mercado</div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{padding:"80px 5%",background:"white"}}>
        <div style={{textAlign:"center",marginBottom:50}}>
          <p style={{color:ORANGE,fontSize:11,fontWeight:700,letterSpacing:3,marginBottom:12}}>CLIENTES SATISFEITOS</p>
          <h2 style={{color:GRAPHITE,fontSize:"2.1rem",fontWeight:900}}>O que dizem sobre nós</h2>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:22}}>
          {testimonials.map(t=>(
            <div key={t.name} style={{
              padding:28,borderRadius:18,background:"#F8FAFC",
              border:"1px solid #E2ECF4",position:"relative",
            }}>
              <div style={{
                position:"absolute",top:22,right:22,
                color:ORANGE,fontSize:14,letterSpacing:2,
              }}>{"★".repeat(t.rating)}</div>
              <div style={{
                fontSize:36,color:`${BLUE}25`,fontFamily:"Georgia,serif",
                lineHeight:1,marginBottom:14,fontWeight:900,
              }}>"</div>
              <p style={{color:"#4B5563",lineHeight:1.72,marginBottom:22,fontSize:14}}>{t.text}</p>
              <div style={{display:"flex",alignItems:"center",gap:12,paddingTop:16,
                borderTop:"1px solid #E8EFF6"}}>
                <img src={t.img} alt={t.name} style={{
                  width:42,height:42,borderRadius:"50%",objectFit:"cover",
                  border:`2px solid ${BLUE}`,
                }}/>
                <div>
                  <div style={{fontWeight:700,color:GRAPHITE,fontSize:13}}>{t.name}</div>
                  <div style={{color:"#9CA3AF",fontSize:11}}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BAND */}
      <section style={{
        padding:"64px 5%",
        background:`linear-gradient(135deg,${BLUE_DEEP} 0%,${BLUE} 100%)`,
        textAlign:"center",
      }}>
        <h2 style={{color:"white",fontSize:"2rem",fontWeight:900,marginBottom:14}}>
          Pronto para sua próxima obra?
        </h2>
        <p style={{color:"rgba(200,230,255,0.8)",marginBottom:32,fontSize:15}}>
          Fale agora pelo WhatsApp e receba um orçamento sem compromisso em minutos.
        </p>
        <a href="https://wa.me/554133676060" style={{
          display:"inline-flex",alignItems:"center",gap:10,
          background:ORANGE,color:"white",
          padding:"16px 36px",borderRadius:12,
          textDecoration:"none",fontWeight:700,fontSize:16,
          boxShadow:`0 8px 32px ${ORANGE}55`,
        }}>💬 Falar no WhatsApp agora</a>
      </section>

      {activeProd && <ProductModal p={activeProd} onClose={()=>setActiveProd(null)}/>}
    </div>
  );
}

/* ── PRODUTOS ────────────────────────────────────────────────── */
function ProdutosPage() {
  const [filter, setFilter] = useState("Todos");
  const [search, setSearch] = useState("");
  const [activeProd, setActiveProd] = useState(null);
  const cats = ["Todos","Telhas","Calhas","Isolamento","Auxiliares"];
  const visible = products.filter(p =>
    (filter==="Todos"||p.cat===filter) &&
    (!search||p.name.toLowerCase().includes(search.toLowerCase()))
  );
  return (
    <div>
      <div style={{
        paddingTop:120,paddingBottom:52,
        background:`linear-gradient(135deg,${GRAPHITE} 0%,${BLUE_DEEP} 100%)`,
        textAlign:"center",
      }}>
        <p style={{color:ORANGE,fontSize:11,fontWeight:700,letterSpacing:3,marginBottom:12}}>CATÁLOGO</p>
        <h1 style={{color:"white",fontSize:"2.5rem",fontWeight:900,marginBottom:14}}>Produtos</h1>
        <p style={{color:"rgba(175,210,235,0.8)",fontSize:"1.05rem"}}>
          Telhas, calhas, isolamento e acessórios para toda sua obra
        </p>
      </div>
      <div style={{
        background:"white",padding:"18px 5%",borderBottom:"1px solid #E8EFF6",
        display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",
        position:"sticky",top:68,zIndex:50,boxShadow:"0 4px 14px rgba(0,0,0,0.05)",
      }}>
        {cats.map(c=>(
          <button key={c} onClick={()=>setFilter(c)} style={{
            background:filter===c?BLUE:"#EFF6FF",color:filter===c?"white":BLUE,
            border:`1px solid ${filter===c?BLUE:"#C8DDF0"}`,
            padding:"7px 18px",borderRadius:999,cursor:"pointer",fontWeight:700,fontSize:12,transition:"all 0.2s",
          }}>{c}</button>
        ))}
        <div style={{marginLeft:"auto",display:"flex",alignItems:"center",
          background:"#F8FAFC",border:"1px solid #E2ECF4",borderRadius:10,padding:"7px 14px",gap:7}}>
          <span>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Buscar produto..." style={{
              border:"none",background:"transparent",fontSize:13,outline:"none",width:190,
            }}/>
        </div>
      </div>
      <div style={{padding:"48px 5%",background:"#F8FAFC"}}>
        {visible.length===0 ? (
          <div style={{textAlign:"center",padding:"80px 0",color:"#9CA3AF"}}>
            <div style={{fontSize:44,marginBottom:16}}>🔍</div>
            <p style={{fontSize:16,fontWeight:600}}>Nenhum produto encontrado</p>
          </div>
        ) : (
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(275px,1fr))",gap:22}}>
            {visible.map(p=><ProductCard key={p.id} p={p} onDetail={()=>setActiveProd(p)}/>)}
          </div>
        )}
      </div>
      {activeProd && <ProductModal p={activeProd} onClose={()=>setActiveProd(null)}/>}
    </div>
  );
}

/* ── SOBRE ───────────────────────────────────────────────────── */
function SobrePage() {
  const pillars = [
    {icon:"🏆",color:BLUE,title:"Qualidade",text:"Produtos certificados e galvanizados com garantia de fábrica em cada entrega."},
    {icon:"⚡",color:ORANGE,title:"Agilidade",text:"Estoque pronto e logística própria para entregar em toda a região."},
    {icon:"🤝",color:"#2D9E6B",title:"Parceria",text:"Condições especiais para construtores, arquitetos e mestres de obras."},
    {icon:"💡",color:"#7C3AED",title:"Expertise",text:"Equipe técnica especializada que orienta do produto à instalação."},
  ];
  return (
    <div>
      <div style={{
        paddingTop:120,paddingBottom:56,
        background:`linear-gradient(135deg,${GRAPHITE} 0%,${BLUE_DEEP} 100%)`,
        textAlign:"center",
      }}>
        <p style={{color:ORANGE,fontSize:11,fontWeight:700,letterSpacing:3,marginBottom:12}}>NOSSA EMPRESA</p>
        <h1 style={{color:"white",fontSize:"2.5rem",fontWeight:900,marginBottom:14}}>Sobre a Patruni Aços</h1>
        <p style={{color:"rgba(175,210,235,0.8)",fontSize:"1.05rem",maxWidth:500,margin:"0 auto"}}>
          Tradição, qualidade e compromisso com cada cliente há mais de 10 anos.
        </p>
      </div>
      <section style={{padding:"80px 5%",background:"white"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center",maxWidth:1160,margin:"0 auto"}}>
          <div style={{position:"relative"}}>
            <img src={IMGS.obra} alt="Equipe Patruni" style={{
              width:"100%",height:430,objectFit:"cover",borderRadius:20,display:"block",
            }}/>
            <div style={{
              position:"absolute",top:-18,right:-18,
              background:`linear-gradient(135deg,${BLUE},${BLUE_DEEP})`,
              color:"white",borderRadius:14,padding:"16px 20px",
              boxShadow:`0 12px 40px ${BLUE}55`,
            }}>
              <div style={{fontWeight:900,fontSize:"1.8rem",lineHeight:1}}>10+</div>
              <div style={{fontSize:11,opacity:0.8}}>anos no<br/>mercado</div>
            </div>
          </div>
          <div>
            <p style={{color:ORANGE,fontSize:11,fontWeight:700,letterSpacing:3,marginBottom:18}}>NOSSA HISTÓRIA</p>
            <h2 style={{color:GRAPHITE,fontSize:"1.9rem",fontWeight:900,lineHeight:1.2,marginBottom:18}}>
              Nascemos para resolver o que outros não resolviam
            </h2>
            <div style={{width:56,height:4,background:`linear-gradient(90deg,${BLUE},${ORANGE})`,borderRadius:2,marginBottom:22}}/>
            <p style={{color:"#6B7280",lineHeight:1.78,marginBottom:16,fontSize:14}}>
              A Patruni Aços nasceu da necessidade de oferecer produtos de cobertura com qualidade real
              e atendimento próximo. Nossa base em Colombo-PR nos coloca no coração do eixo industrial
              e construtivo da região metropolitana de Curitiba.
            </p>
            <p style={{color:"#6B7280",lineHeight:1.78,marginBottom:24,fontSize:14}}>
              Parcerias com os maiores fabricantes do Brasil nos permitem oferecer preços competitivos
              sem abrir mão da qualidade. Cada produto que sai do nosso estoque passa por nossa
              verificação de qualidade.
            </p>
            <div style={{
              background:"#EFF6FF",border:`1px solid ${BLUE}30`,borderRadius:12,
              padding:"16px 20px",borderLeft:`4px solid ${BLUE}`,
            }}>
              <p style={{color:BLUE_DEEP,fontStyle:"italic",lineHeight:1.65,margin:0,fontSize:14}}>
                "Nosso compromisso é simples: o produto certo, no prazo certo, com o preço justo."
              </p>
              <p style={{color:BLUE,fontWeight:700,fontSize:12,marginTop:10}}>— Equipe Patruni Aços</p>
            </div>
          </div>
        </div>
      </section>
      <section style={{
        padding:"70px 5%",
        background:`linear-gradient(135deg,${BLUE_DEEP} 0%,${BLUE} 100%)`,
        textAlign:"center",
      }}>
        <div style={{maxWidth:680,margin:"0 auto"}}>
          <div style={{fontSize:44,marginBottom:22}}>🎯</div>
          <h2 style={{color:"white",fontSize:"1.9rem",fontWeight:900,marginBottom:16}}>Nossa Missão</h2>
          <p style={{color:"rgba(215,238,255,0.88)",fontSize:"1.1rem",lineHeight:1.72,fontStyle:"italic"}}>
            "Fornecer soluções completas em cobertura metálica com qualidade superior,
            atendimento especializado e entrega ágil — sendo o parceiro que construtores
            e proprietários precisam em cada etapa da obra."
          </p>
        </div>
      </section>
      <section style={{padding:"80px 5%",background:"#F8FAFC"}}>
        <div style={{textAlign:"center",marginBottom:48}}>
          <p style={{color:ORANGE,fontSize:11,fontWeight:700,letterSpacing:3,marginBottom:12}}>PILARES</p>
          <h2 style={{color:GRAPHITE,fontSize:"2rem",fontWeight:900}}>O que nos move</h2>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:22}}>
          {pillars.map(pi=>(
            <div key={pi.title} style={{
              background:"white",borderRadius:18,padding:"30px 22px",
              border:"1px solid #E8EFF6",textAlign:"center",
              boxShadow:"0 4px 16px rgba(0,0,0,0.04)",
            }}>
              <div style={{
                width:60,height:60,borderRadius:16,margin:"0 auto 18px",
                background:`${pi.color}14`,display:"flex",alignItems:"center",
                justifyContent:"center",fontSize:26,
              }}>{pi.icon}</div>
              <h3 style={{color:pi.color,fontWeight:800,fontSize:"1.1rem",marginBottom:10}}>{pi.title}</h3>
              <p style={{color:"#6B7280",lineHeight:1.7,fontSize:13}}>{pi.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ── CONTATO ─────────────────────────────────────────────────── */
function ContatoPage() {
  const [form, setForm] = useState({name:"",phone:"",subject:"",message:""});
  const handleChange = k => e => setForm({...form,[k]:e.target.value});
  const handleSubmit = e => {
    e.preventDefault();
    const msg = `Olá! Me chamo ${form.name}.\nAssunto: ${form.subject}\n\n${form.message}\n\nTelefone: ${form.phone}`;
    alert(`Mensagem pronta para envio:\n\n${msg}`);
  };
  const inputStyle = {
    width:"100%",padding:"13px 15px",borderRadius:10,
    border:"1px solid #D1DCE8",fontSize:14,outline:"none",
    background:"#FAFCFF",boxSizing:"border-box",transition:"border 0.2s",
  };
  const info = [
    {icon:"📍",label:"Endereço",value:"R. Rosália Kubis Weigert, 172 - Roça Grande, Colombo-PR 83402-730"},
    {icon:"📞",label:"Telefone",value:"(41) 3367-6060"},
    {icon:"💬",label:"WhatsApp",value:"(41) 3367-6060"},
    {icon:"🕐",label:"Horário",value:"Seg-Sex 8h–18h | Sáb 8h–12h"},
  ];
  return (
    <div>
      <div style={{
        paddingTop:120,paddingBottom:56,
        background:`linear-gradient(135deg,${GRAPHITE} 0%,${BLUE_DEEP} 100%)`,
        textAlign:"center",
      }}>
        <p style={{color:ORANGE,fontSize:11,fontWeight:700,letterSpacing:3,marginBottom:12}}>FALE CONOSCO</p>
        <h1 style={{color:"white",fontSize:"2.5rem",fontWeight:900,marginBottom:14}}>Contato</h1>
        <p style={{color:"rgba(175,210,235,0.8)",fontSize:"1.05rem"}}>
          Tire suas dúvidas ou solicite um orçamento sem compromisso.
        </p>
      </div>
      <section style={{padding:"72px 5%",background:"#F8FAFC"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1.5fr",gap:48,maxWidth:1160,margin:"0 auto"}}>
          <div>
            <h2 style={{color:GRAPHITE,fontWeight:800,fontSize:"1.5rem",marginBottom:8}}>Informações de contato</h2>
            <div style={{width:50,height:4,background:`linear-gradient(90deg,${BLUE},${ORANGE})`,borderRadius:2,marginBottom:28}}/>
            <div style={{display:"flex",flexDirection:"column",gap:14,marginBottom:32}}>
              {info.map(i=>(
                <div key={i.label} style={{
                  display:"flex",gap:14,alignItems:"flex-start",
                  background:"white",borderRadius:12,padding:"14px 18px",border:"1px solid #E8EFF6",
                }}>
                  <span style={{fontSize:22,flexShrink:0}}>{i.icon}</span>
                  <div>
                    <div style={{color:BLUE,fontWeight:700,fontSize:10,letterSpacing:1.5,marginBottom:4}}>{i.label}</div>
                    <div style={{color:GRAPHITE,fontSize:13,lineHeight:1.5}}>{i.value}</div>
                  </div>
                </div>
              ))}
            </div>
            <a href="https://wa.me/554133676060" style={{
              display:"flex",alignItems:"center",gap:10,
              background:"linear-gradient(135deg,#25D366,#128C7E)",
              color:"white",padding:"15px 22px",borderRadius:12,
              textDecoration:"none",fontWeight:700,fontSize:15,
              boxShadow:"0 8px 28px #25D36640",
            }}><span style={{fontSize:22}}>💬</span> Chamar no WhatsApp agora</a>
          </div>
          <div style={{background:"white",borderRadius:20,padding:36,border:"1px solid #E8EFF6",
            boxShadow:"0 8px 40px rgba(0,0,0,0.06)"}}>
            <h3 style={{color:GRAPHITE,fontWeight:800,fontSize:"1.2rem",marginBottom:6}}>Enviar mensagem</h3>
            <p style={{color:"#9CA3AF",fontSize:12,marginBottom:26}}>
              Preencha e sua mensagem vai direto para nosso WhatsApp.
            </p>
            <form onSubmit={handleSubmit} style={{display:"flex",flexDirection:"column",gap:14}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
                <div>
                  <label style={{display:"block",color:GRAPHITE,fontWeight:600,fontSize:12,marginBottom:5}}>Nome *</label>
                  <input required value={form.name} onChange={handleChange("name")}
                    placeholder="Seu nome" style={inputStyle}/>
                </div>
                <div>
                  <label style={{display:"block",color:GRAPHITE,fontWeight:600,fontSize:12,marginBottom:5}}>Telefone</label>
                  <input value={form.phone} onChange={handleChange("phone")}
                    placeholder="(41) 99999-9999" style={inputStyle}/>
                </div>
              </div>
              <div>
                <label style={{display:"block",color:GRAPHITE,fontWeight:600,fontSize:12,marginBottom:5}}>Assunto *</label>
                <select required value={form.subject} onChange={handleChange("subject")}
                  style={{...inputStyle,cursor:"pointer"}}>
                  <option value="">Selecione o assunto</option>
                  <option>Orçamento de telhas</option>
                  <option>Orçamento de calhas</option>
                  <option>Orçamento de isolamento</option>
                  <option>Dúvida técnica</option>
                  <option>Outros</option>
                </select>
              </div>
              <div>
                <label style={{display:"block",color:GRAPHITE,fontWeight:600,fontSize:12,marginBottom:5}}>Mensagem *</label>
                <textarea required value={form.message} onChange={handleChange("message")}
                  placeholder="Descreva sua necessidade, quantidade estimada, localização da obra..."
                  rows={5} style={{...inputStyle,resize:"vertical"}}/>
              </div>
              <button type="submit" style={{
                background:"linear-gradient(135deg,#25D366,#128C7E)",
                color:"white",border:"none",padding:"15px",borderRadius:12,
                cursor:"pointer",fontWeight:700,fontSize:15,
                display:"flex",alignItems:"center",justifyContent:"center",gap:9,
                boxShadow:"0 8px 28px #25D36640",
              }}>💬 Enviar pelo WhatsApp</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ── FOOTER ──────────────────────────────────────────────────── */
function Footer({ setPage }) {
  return (
    <footer style={{background:GRAPHITE,padding:"56px 5% 28px",borderTop:`3px solid ${BLUE}`}}>
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1.5fr",gap:36,marginBottom:44}}>
        <div>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
            <div style={{
              width:38,height:38,borderRadius:8,
              background:`linear-gradient(135deg,${BLUE},${BLUE_DEEP})`,
              display:"flex",alignItems:"center",justifyContent:"center",
              fontWeight:900,fontSize:14,color:"white",
            }}>PA</div>
            <div>
              <div style={{color:"white",fontWeight:800,fontSize:14,letterSpacing:1.5}}>PATRUNI AÇOS</div>
              <div style={{color:`${BLUE}80`,fontSize:9,letterSpacing:2}}>DISTRIBUIDORA OFICIAL</div>
            </div>
          </div>
          <p style={{color:"rgba(145,175,205,0.65)",fontSize:12,lineHeight:1.8,maxWidth:260}}>
            Distribuidora de telhas metálicas, calhas e acessórios para obras em toda a região metropolitana de Curitiba.
          </p>
        </div>
        <div>
          <div style={{color:BLUE,fontWeight:700,fontSize:10,letterSpacing:2.5,marginBottom:16}}>NAVEGAÇÃO</div>
          {["Home","Produtos","Sobre","Contato"].map(l=>(
            <div key={l} onClick={()=>setPage(l)} style={{
              color:"rgba(155,185,210,0.65)",fontSize:12,marginBottom:10,cursor:"pointer",
            }}>{l}</div>
          ))}
        </div>
        <div>
          <div style={{color:BLUE,fontWeight:700,fontSize:10,letterSpacing:2.5,marginBottom:16}}>PRODUTOS</div>
          {["Telhas Metálicas","Calhas e Rufos","Isolamento Térmico","Acessórios"].map(l=>(
            <div key={l} style={{color:"rgba(155,185,210,0.65)",fontSize:12,marginBottom:10}}>{l}</div>
          ))}
        </div>
        <div>
          <div style={{color:BLUE,fontWeight:700,fontSize:10,letterSpacing:2.5,marginBottom:16}}>CONTATO</div>
          {[
            ["📍","R. Rosália Kubis Weigert, 172 - Colombo-PR"],
            ["📞","(41) 3367-6060"],
            ["🕐","Seg–Sex 8h–18h | Sáb 8h–12h"],
          ].map(([icon,text])=>(
            <div key={text} style={{display:"flex",gap:8,marginBottom:10,alignItems:"flex-start"}}>
              <span style={{fontSize:13}}>{icon}</span>
              <span style={{color:"rgba(145,175,205,0.65)",fontSize:12,lineHeight:1.5}}>{text}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{borderTop:"1px solid rgba(255,255,255,0.07)",paddingTop:22,
        display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
        <div style={{color:"rgba(110,140,170,0.55)",fontSize:11}}>
          © 2025 Patruni Aços. Todos os direitos reservados.
        </div>
        <a href="https://wa.me/554133676060" style={{
          display:"flex",alignItems:"center",gap:7,
          background:"rgba(37,211,102,0.1)",border:"1px solid rgba(37,211,102,0.28)",
          color:"#25D366",padding:"7px 16px",borderRadius:999,
          textDecoration:"none",fontSize:12,fontWeight:700,
        }}>💬 (41) 3367-6060</a>
      </div>
    </footer>
  );
}

/* ── WA FLOAT ────────────────────────────────────────────────── */
function WAFloat() {
  const [show, setShow] = useState(false);
  useEffect(()=>{ setTimeout(()=>setShow(true),1800); },[]);
  if(!show) return null;
  return (
    <a href="https://wa.me/554133676060" style={{
      position:"fixed",bottom:26,right:26,zIndex:150,
      width:58,height:58,borderRadius:"50%",
      background:"linear-gradient(135deg,#25D366,#128C7E)",
      display:"flex",alignItems:"center",justifyContent:"center",
      fontSize:27,boxShadow:"0 8px 28px #25D36658",
      textDecoration:"none",
    }}>💬</a>
  );
}

/* ── APP ─────────────────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("Home");
  useEffect(()=>{ window.scrollTo(0,0); },[page]);
  const pages = { Home:<HomePage setPage={setPage}/>, Produtos:<ProdutosPage/>, Sobre:<SobrePage/>, Contato:<ContatoPage/> };
  return (
    <div style={{fontFamily:"'Inter',system-ui,-apple-system,sans-serif",minHeight:"100vh"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        button:hover{opacity:0.9}
        input:focus,textarea:focus,select:focus{
          border-color:${BLUE}!important;
          box-shadow:0 0 0 3px ${BLUE}20!important;
        }
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:#0F1620}
        ::-webkit-scrollbar-thumb{background:${BLUE};border-radius:3px}
      `}</style>
      <Nav page={page} setPage={setPage}/>
      <main>{pages[page]}</main>
      <Footer setPage={setPage}/>
      <WAFloat/>
    </div>
  );
}

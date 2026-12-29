import { useState } from "react";
import "./App.css";

const commercialData = {
  week: {
    label: "Últimos 7 días",
    revenue: "$ 4.850.000",
    profit: "$ 1.940.000",
    sales: "184",
    average: "$ 26.358",
    growth: "+18,6%",
    chart: [35, 52, 43, 68, 56, 82, 72],
  },
  month: {
    label: "Últimos 30 días",
    revenue: "$ 18.450.000",
    profit: "$ 7.380.000",
    sales: "726",
    average: "$ 25.413",
    growth: "+24,8%",
    chart: [42, 58, 48, 72, 62, 88, 76],
  },
  year: {
    label: "Últimos 12 meses",
    revenue: "$ 196.800.000",
    profit: "$ 78.720.000",
    sales: "8.420",
    average: "$ 23.373",
    growth: "+32,4%",
    chart: [30, 45, 42, 60, 55, 75, 92],
  },
};

const products = [
  { name: "Auriculares inalámbricos", category: "Tecnología", units: 248, revenue: "$ 3.720.000", percent: 92 },
  { name: "Botellas térmicas", category: "Accesorios", units: 186, revenue: "$ 2.790.000", percent: 76 },
  { name: "Parlantes bluetooth", category: "Tecnología", units: 124, revenue: "$ 2.480.000", percent: 61 },
  { name: "Organizadores", category: "Hogar", units: 98, revenue: "$ 1.470.000", percent: 43 },
];

const businessData = {
  general: {
    label: "Visión general",
    revenue: "$ 28,4 M",
    costs: "$ 16,2 M",
    result: "$ 12,2 M",
    efficiency: "87,4%",
  },
  operations: {
    label: "Operaciones",
    revenue: "$ 24,8 M",
    costs: "$ 13,6 M",
    result: "$ 11,2 M",
    efficiency: "92,1%",
  },
  objectives: {
    label: "Objetivos",
    revenue: "$ 31,6 M",
    costs: "$ 17,4 M",
    result: "$ 14,2 M",
    efficiency: "94,8%",
  },
};

function Logo({ dark = false }) {
  return (
    <div className={`analytics-logo ${dark ? "logo-dark" : ""}`}>
      <span className="logo-symbol">W.</span>
      <span className="logo-name">
        WHALE <strong>ANALYTICS</strong>
      </span>
    </div>
  );
}

function Landing({ onSelect }) {
  return (
    <main className="analytics-home">
      <header className="analytics-header">
        <Logo />
        <span className="header-label">WHALE TECH / INTELLIGENCE</span>
      </header>

      <section className="analytics-hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="status-dot" />
            DATOS QUE IMPULSAN DECISIONES
          </span>

          <h1>
            Ver más.
            <br />
            <span>Entender mejor.</span>
            <br />
            Decidir con inteligencia.
          </h1>

          <p>
            Transformamos información de tu negocio en conocimiento útil.
            Visualizá lo que sucede, descubrí oportunidades y tomá decisiones
            con mayor claridad.
          </p>

          <button
            className="explore-button"
            onClick={() =>
              document
                .getElementById("proposals")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            EXPLORAR PROPUESTAS <span>↘</span>
          </button>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-core">
            <span className="core-small">DATA</span>
            <span className="core-main">W.</span>
            <span className="core-small">INTELLIGENCE</span>
          </div>
          <div className="floating-data data-one">
            <span>CRECIMIENTO</span>
            <strong>+32.4%</strong>
          </div>
          <div className="floating-data data-two">
            <span>RENDIMIENTO</span>
            <strong>87.4%</strong>
          </div>
          <div className="visual-caption">INFORMACIÓN → CONOCIMIENTO</div>
        </div>
      </section>

      <section className="analytics-intro" id="proposals">
        <div>
          <span className="section-kicker">DOS FORMAS DE VER TU NEGOCIO</span>
          <h2>Elegí tu perspectiva.</h2>
        </div>
        <p>
          Cada empresa necesita información diferente. Por eso diseñamos
          experiencias analíticas adaptadas a distintos objetivos.
        </p>
      </section>

      <section className="proposal-grid">
        <article className="proposal-card commercial-proposal">
          <div className="proposal-top">
            <span>PROPUESTA 01</span>
            <span className="proposal-number">01 / 02</span>
          </div>

          <div className="proposal-icon commercial-icon">
            <span>↗</span>
          </div>

          <span className="proposal-category">ANÁLISIS COMERCIAL</span>
          <h3>El movimiento de tus ventas, bajo control.</h3>
          <p>
            Una mirada clara sobre facturación, rentabilidad, productos y
            evolución comercial para descubrir qué está funcionando.
          </p>

          <div className="proposal-tags">
            <span>Ventas</span>
            <span>Rentabilidad</span>
            <span>Productos</span>
          </div>

          <button onClick={() => onSelect("commercial")}>
            EXPLORAR DASHBOARD <span>→</span>
          </button>
        </article>

        <article className="proposal-card enterprise-proposal">
          <div className="proposal-top">
            <span>PROPUESTA 02</span>
            <span className="proposal-number">02 / 02</span>
          </div>

          <div className="proposal-icon enterprise-icon">
            <span>⌘</span>
          </div>

          <span className="proposal-category">INTELIGENCIA EMPRESARIAL</span>
          <h3>Una visión integral para gestionar mejor.</h3>
          <p>
            Indicadores, costos, resultados y rendimiento operativo reunidos
            en un centro de inteligencia para la toma de decisiones.
          </p>

          <div className="proposal-tags">
            <span>Gestión</span>
            <span>Indicadores</span>
            <span>Resultados</span>
          </div>

          <button onClick={() => onSelect("enterprise")}>
            EXPLORAR INTELIGENCIA <span>→</span>
          </button>
        </article>
      </section>

      <footer className="analytics-footer">
        <Logo />
        <span>WHALE TECH · TECNOLOGÍA PARA CRECER</span>
        <span>© 2026</span>
      </footer>
    </main>
  );
}

function CommercialDashboard({ onBack }) {
  const [period, setPeriod] = useState("month");
  const [category, setCategory] = useState("Todas");
  const data = commercialData[period];

  const filteredProducts =
    category === "Todas"
      ? products
      : products.filter((product) => product.category === category);

  return (
    <main className="commercial-dashboard">
      <header className="dashboard-header commercial-header">
        <Logo dark />
        <div className="dashboard-header-right">
          <span className="demo-indicator">● DEMOSTRACIÓN INTERACTIVA</span>
          <button className="back-button" onClick={onBack}>
            ← VOLVER
          </button>
        </div>
      </header>

      <section className="commercial-heading">
        <div>
          <span className="section-kicker">ANALYTICS / COMERCIAL</span>
          <h1>Tu negocio en perspectiva.</h1>
          <p>Un resumen inteligente de tu actividad comercial.</p>
        </div>

        <select
          value={period}
          onChange={(event) => setPeriod(event.target.value)}
          className="period-select"
        >
          <option value="week">Últimos 7 días</option>
          <option value="month">Últimos 30 días</option>
          <option value="year">Últimos 12 meses</option>
        </select>
      </section>

      <section className="commercial-kpis">
        <article className="commercial-kpi">
          <span>FACTURACIÓN</span>
          <strong>{data.revenue}</strong>
          <small>↗ {data.growth} respecto al período anterior</small>
        </article>
        <article className="commercial-kpi">
          <span>RENTABILIDAD</span>
          <strong>{data.profit}</strong>
          <small>Resultado comercial estimado</small>
        </article>
        <article className="commercial-kpi">
          <span>VENTAS REALIZADAS</span>
          <strong>{data.sales}</strong>
          <small>Operaciones registradas</small>
        </article>
        <article className="commercial-kpi">
          <span>TICKET PROMEDIO</span>
          <strong>{data.average}</strong>
          <small>Valor medio por operación</small>
        </article>
      </section>

      <section className="commercial-content-grid">
        <article className="commercial-panel sales-panel">
          <div className="panel-heading">
            <div>
              <span className="panel-kicker">EVOLUCIÓN COMERCIAL</span>
              <h2>Movimiento de ventas</h2>
            </div>
            <span className="chart-badge">↗ {data.growth}</span>
          </div>

          <div className="sales-chart">
            <div className="chart-y-labels">
              <span>100%</span>
              <span>75%</span>
              <span>50%</span>
              <span>25%</span>
              <span>0%</span>
            </div>

            <div className="chart-plot">
              {[0, 1, 2, 3].map((item) => (
                <div className="chart-guide" key={item} />
              ))}
              <div className="chart-bars">
                {data.chart.map((value, index) => (
                  <div className="bar-column" key={index}>
                    <div
                      className="commercial-bar"
                      style={{ height: `${value}%` }}
                      title={`Actividad: ${value}%`}
                    />
                    <span>
                      {["L", "M", "X", "J", "V", "S", "D"][index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="chart-legend">
            <span className="legend-dot" />
            Actividad comercial
            <span className="legend-note">{data.label}</span>
          </div>
        </article>

        <article className="commercial-panel insight-panel">
          <span className="panel-kicker">LECTURA INTELIGENTE</span>
          <div className="insight-symbol">✳</div>
          <h2>Una oportunidad para crecer.</h2>
          <p>
            Tus indicadores muestran una evolución positiva. Identificar los
            productos con mayor movimiento puede ayudarte a planificar mejor
            tus próximas compras.
          </p>
          <div className="insight-bottom">
            <span>ANÁLISIS AUTOMATIZADO</span>
            <span>↗</span>
          </div>
        </article>
      </section>

      <section className="commercial-panel products-panel">
        <div className="panel-heading products-heading">
          <div>
            <span className="panel-kicker">RENDIMIENTO DE PRODUCTOS</span>
            <h2>Lo que mueve tu negocio.</h2>
          </div>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="category-select"
          >
            <option>Todas</option>
            <option>Tecnología</option>
            <option>Accesorios</option>
            <option>Hogar</option>
          </select>
        </div>

        <div className="product-table">
          <div className="product-row product-table-header">
            <span>PRODUCTO</span>
            <span>UNIDADES</span>
            <span>FACTURACIÓN</span>
            <span>DESEMPEÑO</span>
          </div>

          {filteredProducts.map((product) => (
            <div className="product-row" key={product.name}>
              <strong>{product.name}</strong>
              <span>{product.units}</span>
              <span>{product.revenue}</span>
              <div className="product-performance">
                <div>
                  <span style={{ width: `${product.percent}%` }} />
                </div>
                <small>{product.percent}%</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="dashboard-footer">
        DATOS FICTICIOS · DEMOSTRACIÓN WHALE ANALYTICS
      </footer>
    </main>
  );
}

function EnterpriseDashboard({ onBack }) {
  const [view, setView] = useState("general");
  const data = businessData[view];

  return (
    <main className="enterprise-dashboard">
      <aside className="enterprise-sidebar">
        <Logo />
        <span className="sidebar-label">CENTRO DE INTELIGENCIA</span>

        <nav className="enterprise-nav">
          <button
            className={view === "general" ? "active" : ""}
            onClick={() => setView("general")}
          >
            <span>◈</span> Visión general
          </button>
          <button
            className={view === "operations" ? "active" : ""}
            onClick={() => setView("operations")}
          >
            <span>⌘</span> Operaciones
          </button>
          <button
            className={view === "objectives" ? "active" : ""}
            onClick={() => setView("objectives")}
          >
            <span>◎</span> Objetivos
          </button>
        </nav>

        <div className="sidebar-bottom">
          <span>WHALE TECH</span>
          <span>BUSINESS INTELLIGENCE</span>
        </div>
      </aside>

      <section className="enterprise-main">
        <header className="enterprise-topbar">
          <div>
            <span className="enterprise-breadcrumb">
              WHALE ANALYTICS / EMPRESARIAL
            </span>
            <span className="enterprise-live">
              <span /> SISTEMA DE DEMOSTRACIÓN
            </span>
          </div>
          <button className="enterprise-back" onClick={onBack}>
            ← VOLVER A PROPUESTAS
          </button>
        </header>

        <section className="enterprise-title">
          <div>
            <span className="section-kicker">BUSINESS INTELLIGENCE</span>
            <h1>Centro de inteligencia.</h1>
            <p>Una visión estratégica del rendimiento de tu organización.</p>
          </div>
          <div className="enterprise-date">
            <span>PERÍODO DE ANÁLISIS</span>
            <strong>MES ACTUAL · 2026</strong>
          </div>
        </section>

        <section className="enterprise-kpis">
          <article className="enterprise-kpi">
            <span>INGRESOS TOTALES</span>
            <strong>{data.revenue}</strong>
            <small>Facturación consolidada</small>
            <div className="kpi-decoration">↗</div>
          </article>
          <article className="enterprise-kpi">
            <span>COSTOS OPERATIVOS</span>
            <strong>{data.costs}</strong>
            <small>Estructura de costos</small>
            <div className="kpi-decoration">⌁</div>
          </article>
          <article className="enterprise-kpi highlight-kpi">
            <span>RESULTADO NETO</span>
            <strong>{data.result}</strong>
            <small>Resultado estimado</small>
            <div className="kpi-decoration">◈</div>
          </article>
          <article className="enterprise-kpi">
            <span>EFICIENCIA OPERATIVA</span>
            <strong>{data.efficiency}</strong>
            <small>Indicador de rendimiento</small>
            <div className="kpi-decoration">◎</div>
          </article>
        </section>

        <section className="enterprise-analysis-grid">
          <article className="enterprise-panel performance-panel">
            <div className="enterprise-panel-heading">
              <div>
                <span>01 / RENDIMIENTO</span>
                <h2>Indicadores de gestión</h2>
              </div>
              <span className="panel-code">BI.001</span>
            </div>

            <div className="performance-visual">
              <div className="performance-ring">
                <div>
                  <strong>{data.efficiency}</strong>
                  <span>EFICIENCIA</span>
                </div>
              </div>
              <div className="ring-description">
                <span>ÍNDICE DE DESEMPEÑO</span>
                <strong>Rendimiento operativo</strong>
                <p>
                  Indicador general del cumplimiento y eficiencia de los
                  procesos.
                </p>
              </div>
            </div>

            <div className="performance-scale">
              <span>0%</span>
              <div><span /></div>
              <span>100%</span>
            </div>
          </article>

          <article className="enterprise-panel cost-panel">
            <div className="enterprise-panel-heading">
              <div>
                <span>02 / ESTRUCTURA</span>
                <h2>Distribución de recursos</h2>
              </div>
              <span className="panel-code">BI.002</span>
            </div>

            <div className="cost-bars">
              {[
                ["Personal", 78, "$ 6,4 M"],
                ["Operaciones", 62, "$ 4,8 M"],
                ["Logística", 45, "$ 3,1 M"],
                ["Administración", 30, "$ 1,9 M"],
              ].map(([name, value, amount]) => (
                <div className="cost-item" key={name}>
                  <div className="cost-label">
                    <span>{name}</span>
                    <strong>{amount}</strong>
                  </div>
                  <div className="cost-track">
                    <span style={{ width: `${value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="enterprise-bottom-grid">
          <article className="enterprise-panel objective-panel">
            <div className="enterprise-panel-heading">
              <div>
                <span>03 / PLANIFICACIÓN</span>
                <h2>Objetivos estratégicos</h2>
              </div>
              <span className="panel-code">BI.003</span>
            </div>

            {[
              ["Crecimiento comercial", 82],
              ["Optimización de costos", 68],
              ["Eficiencia operativa", 91],
            ].map(([name, value]) => (
              <div className="objective-item" key={name}>
                <div>
                  <span>{name}</span>
                  <strong>{value}%</strong>
                </div>
                <div className="objective-track">
                  <span style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </article>

          <article className="enterprise-panel strategic-panel">
            <span className="strategic-symbol">◈</span>
            <span className="panel-kicker">LECTURA ESTRATÉGICA</span>
            <h2>Los datos conectan todas las áreas.</h2>
            <p>
              Una visión integrada permite detectar desvíos, evaluar
              resultados y anticipar oportunidades de mejora.
            </p>
            <span className="strategic-footer">INTELIGENCIA PARA DECIDIR</span>
          </article>
        </section>

        <footer className="enterprise-footer">
          <span>WHALE ANALYTICS</span>
          <span>DATOS FICTICIOS · ENTORNO DEMOSTRATIVO</span>
          <span>BI / 2026</span>
        </footer>
      </section>
    </main>
  );
}

function App() {
  const [selectedDemo, setSelectedDemo] = useState(null);

  if (selectedDemo === "commercial") {
    return <CommercialDashboard onBack={() => setSelectedDemo(null)} />;
  }

  if (selectedDemo === "enterprise") {
    return <EnterpriseDashboard onBack={() => setSelectedDemo(null)} />;
  }

  return <Landing onSelect={setSelectedDemo} />;
}

export default App;

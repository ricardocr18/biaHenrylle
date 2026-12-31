import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { FaInfoCircle, FaSyncAlt, FaCheckCircle, FaTimesCircle, FaSpinner, FaHome, FaGlobe, FaLock, FaBalanceScale, FaQuestion } from "react-icons/fa";
import { useLog } from "../contexts/LogContext.jsx";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8080";

const TIMEOUT_MS = 5000;

const getEnvironmentInfo = () => {
  const { protocol, hostname, port } = window.location;

  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return { type: "local", label: "Local", description: `${hostname}:${port}`, color: "#3b82f6" };
  }
  if (/^\d+\.\d+\.\d+\.\d+$/.test(hostname) && protocol === "http:") {
    return { type: "ip-http", label: "IP Direto", description: `${hostname}${port ? ":" + port : ""}`, color: "#f59e0b" };
  }
  if (protocol === "http:" && hostname.includes(".elb.")) {
    return { type: "alb-http", label: "ALB HTTP", description: hostname, color: "#ef4444" };
  }
  if (protocol === "https:") {
    return { type: "domain-https", label: "Produção", description: hostname, color: "#22c55e" };
  }
  return { type: "other", label: "Outro", description: `${hostname}${port ? ":" + port : ""}`, color: "#6b7280" };
};

const EnvIcon = ({ type }) => {
  const icons = {
    local: <FaHome />,
    "ip-http": <FaGlobe />,
    "alb-http": <FaBalanceScale />,
    "domain-https": <FaLock />,
    other: <FaQuestion />,
  };
  return icons[type] || <FaQuestion />;
};

const Version = () => {
  const [versionData, setVersionData] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | online | offline
  const [error, setError] = useState(null);
  const { addLog, logApiRequest, logApiResponse, logApiError } = useLog();

  const fetchVersion = useCallback(async () => {
    setStatus("loading");
    setError(null);

    const url = `${apiUrl}/api/versao`;
    logApiRequest("GET", url);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const response = await fetch(url, {
        cache: "no-cache",
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const text = await response.text();
      logApiResponse("GET", url, response.status, text);
      addLog("SUCCESS", "Versão obtida", text);

      setVersionData(text);
      setStatus("online");
    } catch (err) {
      clearTimeout(timeoutId);
      const message =
        err.name === "AbortError"
          ? "Tempo limite excedido (5s). Verifique se o servidor está disponível."
          : "Não foi possível obter a versão da API. Verifique se o servidor está disponível.";

      logApiError("GET", url, err);
      addLog("ERROR", "Falha ao obter versão", err.message);

      setError(message);
      setStatus("offline");
    }
  }, [addLog, logApiRequest, logApiResponse, logApiError]);

  useEffect(() => {
    addLog("INFO", "Tela de versão carregada", `API URL: ${apiUrl}`);
    fetchVersion();
  }, [fetchVersion, addLog]);

  const env = getEnvironmentInfo();

  const StatusIcon = () => {
    if (status === "loading") return <FaSpinner className="spin" style={{ color: "#f59e0b" }} />;
    if (status === "online") return <FaCheckCircle style={{ color: "var(--accent-success)" }} />;
    if (status === "offline") return <FaTimesCircle style={{ color: "var(--accent-danger)" }} />;
    return null;
  };

  const statusLabel = { idle: "—", loading: "Verificando...", online: "Online", offline: "Offline" }[status];

  return (
    <div className="about-page">
      {/* Breadcrumb */}
      <nav className="version-breadcrumb" aria-label="breadcrumb">
        <Link to="/" className="breadcrumb-link">Início</Link>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-current">Versão</span>
      </nav>

      <div className="about-content">
        <div className="feature-grid version-grid">

          {/* Card: Status da API */}
          <div className="feature-card highlight">
            <h3>
              <FaInfoCircle style={{ marginRight: "0.5rem", color: "var(--accent-primary)" }} />
              Versão da API
            </h3>

            {status === "loading" && (
              <p className="version-loading">
                <FaSpinner className="spin" /> Carregando...
              </p>
            )}

            {status === "offline" && error && (
              <p className="version-error">{error}</p>
            )}

            {status === "online" && versionData && (
              <h4>{versionData}</h4>
            )}
          </div>

          {/* Card: Conectividade */}
          <div className="feature-card">
            <h3>Conectividade</h3>
            <div className="version-status-row">
              <StatusIcon />
              <span
                className="version-status-label"
                style={{
                  color: status === "online" ? "var(--accent-success)" : status === "offline" ? "var(--accent-danger)" : "var(--text-secondary)",
                }}
              >
                {statusLabel}
              </span>
            </div>
            <p style={{ marginTop: "0.5rem", fontSize: "0.8rem" }}>
              {apiUrl}
            </p>
          </div>

          {/* Card: Ambiente */}
          <div className="feature-card">
            <h3>Ambiente</h3>
            <div className="version-status-row">
              <span style={{ color: env.color }}>
                <EnvIcon type={env.type} />
              </span>
              <span className="version-env-label" style={{ color: env.color }}>
                {env.label}
              </span>
            </div>
            <p style={{ marginTop: "0.5rem", fontSize: "0.8rem" }}>
              {env.description}
            </p>
          </div>

        </div>

        {/* Botão Atualizar */}
        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <button
            className="btn"
            onClick={fetchVersion}
            disabled={status === "loading"}
            title="Reexecutar chamada à API"
          >
            <FaSyncAlt style={{ marginRight: "0.4rem" }} />
            {status === "loading" ? "Atualizando..." : "Atualizar"}
          </button>
        </div>
      </div>

      <div className="about-footer">
        <Link to="/" className="back-button">
          ← Voltar
        </Link>
      </div>
    </div>
  );
};

export default Version;

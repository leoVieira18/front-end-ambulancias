import moment from "moment";

export const pad = (num) => (num < 10 ? `0${num}` : `${num}`);

export const formattedDate = (dateString) => {
  if (!dateString || typeof dateString !== "string") return " - ";
  const date = new Date(dateString.replace(/-/g, "/"));
  if (Number.isNaN(date.getTime())) return dateString;

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
};

export const formatToTimeChat = (dateTime) => {
  if (!dateTime || typeof dateTime !== "string") return "";
  const parts = dateTime.split(" ");
  const time = parts[1] || parts[0] || "";
  return time.slice(0, 5);
};

export const formattedTel = (num) => {
  if (!num) return "";
  const str = String(num);
  if (str.length === 9) {
    return `${str.slice(0, 5)}-${str.slice(5)}`;
  }
  if (str.length === 8) {
    return `${str.slice(0, 4)}-${str.slice(4)}`;
  }
  return str;
};

export const calculateElapsedTime = (startDateStr, endDateInput = new Date()) => {
  if (!startDateStr) return "-";
  const startTime = new Date(
    typeof startDateStr === "string"
      ? startDateStr.replace(/-/g, "/")
      : startDateStr
  );
  const endTime =
    endDateInput instanceof Date
      ? endDateInput
      : new Date(String(endDateInput).replace(/-/g, "/"));

  if (Number.isNaN(startTime.getTime()) || Number.isNaN(endTime.getTime())) {
    return "-";
  }

  const diffInSeconds = Math.max(0, Math.floor((endTime - startTime) / 1000));
  const hoursDiff = Math.floor(diffInSeconds / 3600);
  const minutesDiff = Math.floor((diffInSeconds % 3600) / 60);
  const secondsDiff = diffInSeconds % 60;

  return `${pad(hoursDiff)}:${pad(minutesDiff)}:${pad(secondsDiff)}`;
};

export const calculaHoraEstimada = (dataHora, tempoEstimado = 0) => {
  if (!dataHora) return "-";
  return moment(dataHora).add(Number(tempoEstimado) || 0, "minute").format("HH:mm");
};

export const getFormattedTime = (item) => {
  const cod = item?.status_sol?.cod ?? item?.statusSolicitacao;
  if (cod > 2 && cod != 8) {
    const tempoEstimado = item?.regulacao?.disparo?.tempoEstimado ?? 0;
    return calculaHoraEstimada(item.dhSolicitacao, tempoEstimado);
  }
  return "-";
};

export const getStatusClass = (statusCode, mode = "default") => {
  const statusStr = String(statusCode);
  if (mode === "autorizar") {
    return {
      trCancelado: statusStr === "0",
      trAguardandoLiberacao: statusStr === "2",
      trNormal: ["1", "3", "4", "5", "6"].includes(statusStr),
      trFinalizado: ["7", "9", "10"].includes(statusStr),
      trEmRegula: statusStr === "8",
    };
  }
  return {
    trCancelado: statusStr === "0",
    trAguardando: statusStr === "1",
    trNormal: ["2", "3", "4", "5", "6"].includes(statusStr),
    trFinalizado: ["7", "9", "10"].includes(statusStr),
    trEmRegula: statusStr === "8",
  };
};

export const getStatusLabel = (cod, variant = "vagaZero") => {
  const code = Number(cod);
  if (variant === "agendamento") {
    switch (code) {
      case 0:
        return "Cancelado";
      case 1:
        return "Aguardando Autorização";
      case 2:
        return "Disponivel para Disparo";
      case 3:
        return "Não Autorizado";
      case 4:
        return "Chegou na Solicitante";
      case 5:
        return "Saiu da Solicitante";
      case 6:
        return "Chegou no Destino";
      case 7:
        return "Finalizado";
      default:
        return "Unknown";
    }
  }

  if (variant === "acompanhar") {
    switch (code) {
      case 0:
        return "Cancelado";
      case 1:
        return "Aguardando Liberação";
      case 2:
        return "Aguardando disparo";
      case 3:
        return "Caminho da Solicitante";
      case 4:
        return "Parada na solicitante";
      case 5:
        return "Caminho da Executante";
      case 6:
        return "Parada na Executante";
      case 7:
        return "Finalizado";
      case 8:
        return "Em Regulação";
      case 9:
        return "Ambulância própria";
      default:
        return "";
    }
  }

  switch (code) {
    case 0:
      return "Cancelado";
    case 1:
      return "Aguardando regulação";
    case 2:
      return "Aguardando disparo de ambulância";
    case 3:
      return "A caminho da solicitante";
    case 4:
      return "Parada na solicitante";
    case 5:
      return "A caminho da executante";
    case 6:
      return "Parada na executante";
    case 7:
      return "Finalizado";
    case 8:
      return "Em regulação";
    case 9:
      return "Ambulância própria";
    default:
      return "Unknown";
  }
};

export const getDetailsByOpcaoCargo = (item, idOpcaoCargo) => {
  const profissionais = item?.regulacao?.disparo?.equipe?.profissional;
  if (!Array.isArray(profissionais)) {
    return [{ nome: "", telefone: "" }];
  }
  const matches = profissionais
    .filter((p) => Number(p.idOpcaoCargo) === Number(idOpcaoCargo))
    .map((p) => ({ nome: p.nome, telefone: p.telefone }));

  return matches.length > 0 ? matches : [{ nome: "", telefone: "" }];
};

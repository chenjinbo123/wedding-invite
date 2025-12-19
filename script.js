const INVITE = {
  groom: "陈金波",
  bride: "刘珊珊",
  eventDateISO: "2026-02-22T18:00:00+08:00",
  dateText: "2026年2月22日（周日）",
  timeText: "下午 6:00",
  venue: "绿岛生态园宴会中心",
  address: "盐城市大丰区通港大道与丰华北路交叉口东北140米",
  mapUrl: "https://surl.amap.com/1w854kElu9Xn",
  invitation:
    "谨定于 2026年2月22日（周日）18:00，在绿岛生态园宴会中心设宴，诚挚邀请您与家人拨冗莅临，共同分享我们的喜悦与幸福。期待您的光临！",
};

function $(id) {
  return document.getElementById(id);
}

function pad2(value) {
  return String(value).padStart(2, "0");
}

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

async function copyText(text) {
  if (!text) return false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // ignore and fall back
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function msToParts(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const totalHours = Math.floor(totalMinutes / 60);
  const hours = totalHours % 24;
  const days = Math.floor(totalHours / 24);
  return { days, hours, minutes, seconds };
}

function updateCountdown(targetDate) {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();

  const { days, hours, minutes, seconds } = msToParts(diff);
  $("cdDays").textContent = String(days);
  $("cdHours").textContent = pad2(hours);
  $("cdMinutes").textContent = pad2(minutes);
  $("cdSeconds").textContent = pad2(seconds);

  const note = $("countdownNote");
  if (!note) return;
  if (diff <= 0) {
    note.textContent = "今天就是我们的大喜之日，欢迎光临！";
  } else if (days >= 30) {
    note.textContent = "提前期待，与您相见。";
  } else {
    note.textContent = "倒计时开始，等你来见证。";
  }
}

function hydrate() {
  $("groom").textContent = INVITE.groom;
  $("bride").textContent = INVITE.bride;
  $("signatureNames").textContent = `${INVITE.groom} & ${INVITE.bride}`;
  $("dateText").textContent = INVITE.dateText;
  $("timeText").textContent = INVITE.timeText;
  $("venueText").textContent = INVITE.venue;
  $("addressText").textContent = INVITE.address;
  $("invitationText").textContent = INVITE.invitation;

  const btnMap = $("btnMap");
  btnMap.href = INVITE.mapUrl;
  btnMap.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = INVITE.mapUrl;
  });

  $("btnCopy").addEventListener("click", async () => {
    const ok = await copyText(INVITE.address);
    showToast(ok ? "地址已复制" : "复制失败，请长按地址手动复制");
  });

  const target = new Date(INVITE.eventDateISO);
  updateCountdown(target);
  window.setInterval(() => updateCountdown(target), 1000);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", hydrate);
} else {
  hydrate();
}


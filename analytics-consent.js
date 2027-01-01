const MEASUREMENT_ID = "G-8H3VZ7Y6VK";
const CONSENT_STORAGE_KEY = "subio.analytics-consent.v1";
const LANGUAGE_STORAGE_KEY = "subio.ui-language.v1";

const copy = {
  ko: {
    message: "방문 통계와 사이트 개선을 위해 Google Analytics를 사용합니다. 동의한 경우에만 페이지 방문 정보가 전송되며 계정 이메일, UID, API 키는 보내지 않습니다.",
    privacy: "개인정보 처리방침",
    reject: "거부",
    accept: "동의",
    settings: "분석 설정"
  },
  en: {
    message: "We use Google Analytics to understand visits and improve the site. Page visit data is sent only with your consent; account email, UID, and API keys are not sent.",
    privacy: "Privacy Policy",
    reject: "Reject",
    accept: "Accept",
    settings: "Analytics settings"
  }
};

const banner = document.querySelector("#analytics-consent-banner");
const message = document.querySelector("#analytics-consent-message");
const privacyLink = document.querySelector("#analytics-privacy-link");
const rejectButton = document.querySelector("#analytics-consent-reject");
const acceptButton = document.querySelector("#analytics-consent-accept");
const settingsButton = document.querySelector("#analytics-consent-settings");

function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function getLanguage() {
  const savedLanguage = readStorage(LANGUAGE_STORAGE_KEY);
  if (savedLanguage === "ko" || savedLanguage === "en") return savedLanguage;
  return /^ko(?:[-_]|$)/i.test(String(window.navigator?.language ?? "")) ? "ko" : "en";
}

function renderCopy() {
  const languageCopy = copy[getLanguage()];
  if (message) message.textContent = languageCopy.message;
  if (privacyLink) privacyLink.textContent = languageCopy.privacy;
  if (rejectButton) rejectButton.textContent = languageCopy.reject;
  if (acceptButton) acceptButton.textContent = languageCopy.accept;
  if (settingsButton) settingsButton.textContent = languageCopy.settings;
}

function updateConsent(analyticsStorage) {
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", { analytics_storage: analyticsStorage });
  }
}

function sanitizePageUrl(value) {
  try {
    const url = new URL(value);
    return `${url.origin}${url.pathname}`;
  } catch {
    return "";
  }
}

function initializeAnalytics() {
  if (!/^G-[A-Z0-9]+$/.test(MEASUREMENT_ID)) return;
  if (window.__subioAnalyticsLoaded) {
    updateConsent("granted");
    return;
  }

  window.__subioAnalyticsLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  updateConsent("granted");
  window.gtag("js", new Date());
  window.gtag("config", MEASUREMENT_ID, {
    page_location: sanitizePageUrl(window.location.href),
    page_referrer: sanitizePageUrl(document.referrer),
    page_path: window.location.pathname,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.append(script);
}

function clearAnalyticsCookies() {
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name.startsWith("_ga")) {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    }
  }
}

function saveChoice(choice) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Apply the choice for this page view even when browser storage is unavailable.
  }
  banner.hidden = true;
  if (choice === "accepted") initializeAnalytics();
  else {
    updateConsent("denied");
    clearAnalyticsCookies();
  }
}

function showConsentBanner() {
  renderCopy();
  if (banner) banner.hidden = false;
}

renderCopy();
document.addEventListener("subio-language-change", renderCopy);
settingsButton?.addEventListener("click", showConsentBanner);
acceptButton?.addEventListener("click", () => saveChoice("accepted"));
rejectButton?.addEventListener("click", () => saveChoice("rejected"));

const savedChoice = readStorage(CONSENT_STORAGE_KEY);
if (savedChoice === "accepted") initializeAnalytics();
else if (savedChoice !== "rejected") showConsentBanner();
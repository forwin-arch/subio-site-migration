import {
  commonLanguageCodes,
  getLanguageByCode,
  getLanguageLabel,
  supportedLanguages
} from "./language-catalog.js";
import { initializeFirebaseClient } from "./firebase-client.js";
import { getUiLanguage } from "./localization.js?v=20261231-seo-content-1";
import { ADMIN_LOGIN_COOLDOWN_MS, isAdminLoginAttemptBlocked } from "./admin-login-policy.js?v=20261227-admin-login-cooldown";
import { getPayPalPackageSummary, getSelectedPayPalPackage } from "./paypal-package-selection.js?v=20261231-seo-content-1";

const WEB_SUBTITLE_CONVERSION_ENABLED = false;
const videoInput = document.querySelector("#video-input");
const subtitleInput = document.querySelector("#subtitle-input");
const downloadSubtitleButton = document.querySelector("#download-subtitle-button");
const videoList = document.querySelector("#video-list");
const videoPlayer = document.querySelector("#video-player");
const playerPlaceholder = document.querySelector("#player-placeholder");
const activeVideoName = document.querySelector("#active-video-name");
const subtitleSelect = document.querySelector("#subtitle-select");
const subtitleStatus = document.querySelector("#subtitle-status");
const playerMessage = document.querySelector("#player-message");
const videoCount = document.querySelector("#video-count");
const transcriptionLanguage = document.querySelector("#transcription-language");
const subtitleTargetLanguage = document.querySelector("#subtitle-target-language");
const detectedLanguageStatus = document.querySelector("#detected-language-status");
const subtitleTranslationNote = document.querySelector("#subtitle-translation-note");
const providerSelect = document.querySelector("#provider-key-provider");
const providerKeyIssuanceLink = document.querySelector("#provider-key-issuance-link");
const providerLabelInput = document.querySelector("#provider-key-label");
const providerApiKeyInput = document.querySelector("#provider-api-key");
const providerKeyStorageConsent = document.querySelector("#provider-key-storage-consent");
const speechProviderSelect = document.querySelector("#speech-provider-select");
const translationProviderSelect = document.querySelector("#translation-provider-select");
const providerRoutingStatus = document.querySelector("#provider-routing-status");
const providerStatusLabel = document.querySelector(".provider-status");
const saveAiSettingsButton = document.querySelector("#save-ai-settings");
const aiSettingsStatus = document.querySelector("#ai-settings-status");
const providerCredentialList = document.querySelector("#provider-credentials");
const accountStatus = document.querySelector("#account-status");
const accountAuthButton = document.querySelector("#account-auth-button");
const accountLogoutButton = document.querySelector("#account-logout-button");
const topbarCreditBalance = document.querySelector("#topbar-credit-balance");
const sidebarCreditBalance = document.querySelector("#sidebar-credit-balance");
const coinTopupBalance = document.querySelector("#coin-topup-balance");
const paypalPaymentStatus = document.querySelector("#paypal-payment-status");
const openingPromoNotes = document.querySelectorAll("[data-opening-promo]");
const paypalPackageSelect = document.querySelector("#paypal-package-select");
const coinPackageList = document.querySelector("#coin-package-list");
const creditHistoryStatus = document.querySelector("#credit-history-status");
const creditHistoryList = document.querySelector("#credit-history-list");
const refreshCreditHistoryButton = document.querySelector("#refresh-credit-history");
const jobChargePanel = document.querySelector("#job-charge-panel");
const jobChargeDetails = document.querySelector("#job-charge-details");
const jobChargeStatus = document.querySelector("#job-charge-status");
const confirmJobChargeButton = document.querySelector("#confirm-job-charge");
const subtitleAiSettingsHint = document.querySelector("#subtitle-ai-settings-hint");
const adminEntryButton = document.querySelector("#admin-entry");
const adminSection = document.querySelector("#admin");
const adminLoginForm = document.querySelector("#admin-login-form");
const adminPasswordInput = document.querySelector("#admin-password");
const adminLoginButton = document.querySelector("#admin-login-button");
const adminLoginStatus = document.querySelector("#admin-login-status");
const adminConsole = document.querySelector("#admin-console");
const adminRefreshUsersButton = document.querySelector("#admin-refresh-users");
const adminMemberSearchInput = document.querySelector("#admin-member-search");
const adminMemberList = document.querySelector("#admin-member-list");
const adminPreviousPageButton = document.querySelector("#admin-previous-page");
const adminNextPageButton = document.querySelector("#admin-next-page");
const adminPageStatus = document.querySelector("#admin-page-status");
const adminGrantForm = document.querySelector("#admin-grant-form");
const adminSelectedUser = document.querySelector("#admin-selected-user");
const adminTargetUidInput = document.querySelector("#admin-target-uid");
const adminCoinAmountInput = document.querySelector("#admin-coin-amount");
const adminGrantReasonInput = document.querySelector("#admin-grant-reason");
const adminGrantButton = document.querySelector("#admin-grant-button");
const adminGrantStatus = document.querySelector("#admin-grant-status");

const AI_ROUTING_STORAGE_KEY = "subly.ai-routing.v1";
const PROVIDER_KEY_CONSENT_POLICY_VERSION = "2026-12-27";
function clearLegacyApiKey() {
  try {
    window.localStorage.removeItem("subly.ai-settings.v1");
  } catch {
    return;
  }
}
clearLegacyApiKey();
const videos = [];
let activeVideoId = null;
let playerObjectUrl = null;
let activeTrackUrl = null;
let conversionInProgress = false;
let conversionTimer = null;
let firebaseClient = null;
let currentUser = null;
let providerCredentials = [];
let providerRouting = { speech: "gemini", translation: "gemini" };
let creditBalance = null;
let paypalConfig = null;
let paypalSdkPromise = null;
let selectedPayPalPackageId = "";
let adminAuthorized = false;
let adminLoginInProgress = false;
let adminLoginCooldownUntil = 0;
let adminMembers = [];
let adminPageTokens = [null];
let adminPageIndex = 0;
let adminNextPageToken = null;
let selectedAdminMember = null;
let pendingAdminGrant = null;
let creditHistoryRequestId = 0;
let creditHistoryEntries = [];

const providerLabels = {
  gemini: "Google Gemini",
  openai: "OpenAI",
  deepl: "DeepL",
  anthropic: "Anthropic"
};
const providerKeyIssuanceUrls = {
  gemini: "https://aistudio.google.com/app/apikey",
  openai: "https://platform.openai.com/api-keys",
  deepl: "https://www.deepl.com/your-account/keys",
  anthropic: "https://console.anthropic.com/settings/keys"
};

function updateProviderKeyIssuanceLink() {
  providerKeyIssuanceLink.href = providerKeyIssuanceUrls[providerSelect.value] || providerKeyIssuanceUrls.gemini;
}

providerSelect.addEventListener("change", updateProviderKeyIssuanceLink);
updateProviderKeyIssuanceLink();

providerRouting = readStoredProviderRouting();

function isSafeApiKey(apiKey) {
  return typeof apiKey === "string" && /^[\x21-\x7E]+$/.test(apiKey);
}

function formatUsageCount(value) {
  return value.toLocaleString(getUiLanguage() === "en" ? "en-US" : "ko-KR");
}

function updateAiSettingsHint() {
  const link = document.createElement("a");
  link.href = "#ai-settings";
  link.textContent = currentUser ? "음성/번역 공급자 관리" : "Google 로그인 후 AI 설정";
  const speechReady = hasSelectedCredential(providerRouting.speech);
  const translationReady = hasSelectedCredential(providerRouting.translation);
  subtitleAiSettingsHint.replaceChildren(
    document.createTextNode(currentUser
      ? `음성 AI: ${providerLabels[providerRouting.speech]}${speechReady ? " 준비됨" : " 키 필요"} · 번역 AI: ${providerLabels[providerRouting.translation]}${translationReady ? " 준비됨" : " 키 필요"} · `
      : "AI 키 설정 · "),
    link
  );
}

function readStoredProviderRouting() {
  try {
    const stored = window.localStorage.getItem(AI_ROUTING_STORAGE_KEY);
    if (!stored) return { speech: "gemini", translation: "gemini" };
    const routing = JSON.parse(stored);
    return {
      speech: ["gemini", "openai"].includes(routing.speech) ? routing.speech : "gemini",
      translation: Object.hasOwn(providerLabels, routing.translation) ? routing.translation : "gemini"
    };
  } catch (error) {
    return { speech: "gemini", translation: "gemini" };
  }
}

function normalizeProviderRouting(routing) {
  if (!routing || typeof routing !== "object") return null;
  if (!(["gemini", "openai"].includes(routing.speech)
    && Object.hasOwn(providerLabels, routing.translation))) return null;
  return { speech: routing.speech, translation: routing.translation };
}

function hasSelectedCredential(provider) {
  return providerCredentials.some((credential) => credential.provider === provider && credential.isSelected);
}

function saveProviderRoutingLocally() {
  try {
    window.localStorage.setItem(AI_ROUTING_STORAGE_KEY, JSON.stringify(providerRouting));
  } catch (error) {
    providerRoutingStatus.textContent = `AI 공급자 선택을 저장하지 못했습니다: ${error.message}`;
  }
}

function saveProviderRouting() {
  saveProviderRoutingLocally();
  if (!firebaseClient || !currentUser) return;
  const routing = { ...providerRouting };
  firebaseClient.call("saveProviderRouting", routing).catch((error) => {
    providerRoutingStatus.textContent = `웹·앱 공급자 설정을 동기화하지 못했습니다: ${error.message}`;
  });
}

function updateProviderRouting() {
  const speechOptions = Array.from(speechProviderSelect.options);
  const translationOptions = Array.from(translationProviderSelect.options);
  speechOptions.forEach((option) => {
    option.disabled = !hasSelectedCredential(option.value);
  });
  translationOptions.forEach((option) => {
    option.disabled = !hasSelectedCredential(option.value);
  });
  speechProviderSelect.disabled = !currentUser || !speechOptions.some((option) => !option.disabled);
  translationProviderSelect.disabled = !currentUser || !translationOptions.some((option) => !option.disabled);

  const availableSpeech = speechOptions.filter((option) => !option.disabled).map((option) => option.value);
  const availableTranslation = translationOptions.filter((option) => !option.disabled).map((option) => option.value);
  if (availableSpeech.length && !availableSpeech.includes(providerRouting.speech)) {
    providerRouting.speech = availableSpeech[0];
  }
  if (availableTranslation.length && !availableTranslation.includes(providerRouting.translation)) {
    providerRouting.translation = availableTranslation[0];
  }
  speechProviderSelect.value = providerRouting.speech;
  translationProviderSelect.value = providerRouting.translation;
  if (!currentUser) {
    providerRoutingStatus.textContent = "Google 로그인 후 공급자를 선택할 수 있습니다.";
    providerStatusLabel.textContent = "로그인 필요";
  } else if (!availableSpeech.length || !availableTranslation.length) {
    providerRoutingStatus.textContent = "선택할 기능에 필요한 공급자 키를 먼저 추가하고 선택하세요.";
    providerStatusLabel.textContent = "키 필요";
  } else {
    providerRoutingStatus.textContent = "선택한 공급자별 API 사용료는 해당 키 소유자의 공급자 계정에 청구됩니다.";
    providerStatusLabel.textContent = "사용 가능";
  }
  updateAiSettingsHint();
  updateTranscriptionLanguageStatus();
}

function updateCreditBalance(balance) {
  creditBalance = Number.isSafeInteger(balance) && balance >= 0 ? balance : null;
  const label = creditBalance === null ? "-- 코인" : `${formatUsageCount(creditBalance)} 코인`;
  topbarCreditBalance.textContent = label;
  sidebarCreditBalance.textContent = creditBalance === null ? "로그인 후 확인" : label;
  coinTopupBalance.textContent = creditBalance === null ? "로그인 후 잔액 확인" : `현재 ${label}`;
  const entry = videos.find((video) => video.id === activeVideoId);
  if (entry) updateJobChargePanel(entry);
}

function renderCreditHistory(entries) {
  if (!entries.length) {
    creditHistoryList.replaceChildren(Object.assign(document.createElement("p"), {
      className: "empty-state",
      textContent: "아직 코인 내역이 없습니다."
    }));
    return;
  }

  const rows = entries.map((entry) => {
    const row = document.createElement("article");
    row.className = "credit-history-row";
    const description = document.createElement("div");
    description.className = "credit-history-description";
    const label = document.createElement("strong");
    label.textContent = entry.label || "코인 변경";
    const details = document.createElement("span");
    const createdAt = entry.createdAt ? new Date(entry.createdAt) : null;
    const timestamp = createdAt && Number.isFinite(createdAt.getTime())
      ? createdAt.toLocaleString(getUiLanguage() === "en" ? "en-US" : "ko-KR", { dateStyle: "medium", timeStyle: "short" })
      : "날짜 정보 없음";
    details.textContent = [timestamp, entry.reason].filter(Boolean).join(" · ");
    description.append(label, details);

    const amount = document.createElement("strong");
    amount.className = `credit-history-amount ${entry.delta > 0 ? "is-credit" : "is-debit"}`;
    amount.textContent = `${entry.delta > 0 ? "+" : "−"}${formatUsageCount(entry.amount)} 코인`;
    row.append(description, amount);
    return row;
  });
  creditHistoryList.replaceChildren(...rows);
}

async function loadCreditHistory() {
  if (!currentUser || !firebaseClient) {
    creditHistoryEntries = [];
    creditHistoryStatus.textContent = "로그인 후 코인 내역을 확인할 수 있습니다.";
    renderCreditHistory([]);
    refreshCreditHistoryButton.disabled = true;
    return;
  }
  const requestId = ++creditHistoryRequestId;
  const uid = currentUser.uid;
  refreshCreditHistoryButton.disabled = true;
  creditHistoryStatus.textContent = "코인 내역을 불러오고 있습니다.";
  try {
    const result = await firebaseClient.call("listCreditHistory", {});
    if (requestId !== creditHistoryRequestId || currentUser?.uid !== uid) return;
    const entries = Array.isArray(result.entries) ? result.entries : [];
    creditHistoryEntries = entries;
    renderCreditHistory(entries);
    creditHistoryStatus.textContent = `${formatUsageCount(entries.length)}건`;
  } catch (error) {
    if (requestId !== creditHistoryRequestId || currentUser?.uid !== uid) return;
    creditHistoryStatus.textContent = `코인 내역을 불러오지 못했습니다: ${error.message}`;
  } finally {
    if (requestId === creditHistoryRequestId && currentUser?.uid === uid) {
      refreshCreditHistoryButton.disabled = false;
    }
  }
}

function updateJobChargePanel(entry) {
  const quote = entry?.pendingTranscription?.chargeQuote;
  if (!quote || entry.id !== activeVideoId) {
    jobChargePanel.hidden = true;
    confirmJobChargeButton.disabled = true;
    return;
  }
  jobChargePanel.hidden = false;
  jobChargeDetails.textContent = `${formatDuration(quote.processedAudioSeconds)} 처리 · ${formatUsageCount(quote.coinAmount)} 코인 차감 예정`;
  if (entry.pendingTranscription.chargeStatus === "charged") {
    jobChargeStatus.textContent = `${formatUsageCount(quote.coinAmount)} 코인 차감이 확정되었습니다. SRT를 다운로드할 수 있습니다.`;
    confirmJobChargeButton.textContent = "차감 완료";
    confirmJobChargeButton.disabled = true;
  } else if (creditBalance !== null && creditBalance < quote.coinAmount) {
    jobChargeStatus.textContent = `잔액 ${formatUsageCount(creditBalance)} 코인 · ${formatUsageCount(quote.coinAmount - creditBalance)} 코인이 부족합니다. 충전 전까지 SRT 다운로드가 잠깁니다.`;
    confirmJobChargeButton.textContent = "코인 잔액 부족";
    confirmJobChargeButton.disabled = true;
  } else {
    jobChargeStatus.textContent = "확정 버튼을 누르면 서버 잔액에서 한 번만 차감됩니다. 확정 전에는 SRT를 다운로드할 수 없습니다.";
    confirmJobChargeButton.textContent = `${formatUsageCount(quote.coinAmount)} 코인 차감 확정`;
    confirmJobChargeButton.disabled = !currentUser;
  }
}

function openAiSettings(message) {
  if (message) aiSettingsStatus.textContent = message;
  window.location.hash = "ai-settings";
  updateMainNavigation();
  document.querySelector("#ai-settings").scrollIntoView({ behavior: "smooth" });
  providerApiKeyInput.focus();
}

function updateMainNavigation() {
  const activeHash = window.location.hash || "#workspace";
  document.querySelectorAll(".main-nav .nav-link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === activeHash);
  });
}

adminEntryButton.addEventListener("click", () => {
  adminSection.hidden = !adminSection.hidden;
  adminEntryButton.setAttribute("aria-expanded", String(!adminSection.hidden));
  if (!adminSection.hidden) adminSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

aiSettingsStatus.textContent = "계정에 공급자 키를 저장하려면 Google 로그인 후 등록하세요.";
updateAiSettingsHint();
updateProviderRouting();
window.addEventListener("hashchange", updateMainNavigation);

function renderProviderCredentials() {
  if (!currentUser) {
    providerCredentialList.replaceChildren(Object.assign(document.createElement("p"), {
      className: "empty-state",
      textContent: "Google 로그인 후 등록된 키를 확인할 수 있습니다."
    }));
    return;
  }
  if (!providerCredentials.length) {
    providerCredentialList.replaceChildren(Object.assign(document.createElement("p"), {
      className: "empty-state",
      textContent: "아직 등록된 키가 없습니다. 공급자에서 발급한 키를 추가하세요."
    }));
    return;
  }

  const rows = providerCredentials.map((credential) => {
    const row = document.createElement("article");
    row.className = "provider-credential-row";
    const description = document.createElement("div");
    description.className = "provider-credential-description";
    const title = document.createElement("strong");
    title.textContent = `${providerLabels[credential.provider] || credential.provider} · ${credential.label}`;
    const masked = document.createElement("span");
    masked.textContent = credential.maskedKey;
    description.append(title, masked);

    const actions = document.createElement("div");
    actions.className = "provider-credential-actions";
    if (credential.isSelected) {
      const active = document.createElement("span");
      active.className = "credential-active-label";
      active.textContent = "선택됨";
      actions.append(active);
    } else {
      const select = document.createElement("button");
      select.className = "text-button";
      select.type = "button";
      select.dataset.action = "select";
      select.dataset.credentialId = credential.credentialId;
      select.textContent = "선택";
      actions.append(select);
    }
    const remove = document.createElement("button");
    remove.className = "text-button credential-remove";
    remove.type = "button";
    remove.dataset.action = "delete";
    remove.dataset.credentialId = credential.credentialId;
    remove.textContent = "삭제";
    actions.append(remove);
    row.append(description, actions);
    return row;
  });
  providerCredentialList.replaceChildren(...rows);
}

async function refreshProviderCredentials() {
  if (!firebaseClient || !currentUser) {
    providerCredentials = [];
    updateProviderRouting();
    renderProviderCredentials();
    return;
  }
  const result = await firebaseClient.call("listProviderCredentials", {});
  providerCredentials = Array.isArray(result.credentials) ? result.credentials : [];
  providerRouting = normalizeProviderRouting(result.routing) || readStoredProviderRouting();
  const routingBeforeAvailabilityCheck = { ...providerRouting };
  updateProviderRouting();
  saveProviderRoutingLocally();
  if (!normalizeProviderRouting(result.routing)
    || routingBeforeAvailabilityCheck.speech !== providerRouting.speech
    || routingBeforeAvailabilityCheck.translation !== providerRouting.translation) {
    try {
      await firebaseClient.call("saveProviderRouting", providerRouting);
    } catch (error) {
      providerRoutingStatus.textContent = `웹·앱 공급자 설정을 동기화하지 못했습니다: ${error.message}`;
    }
  }
  renderProviderCredentials();
}

function updateAccountUi(user) {
  if (currentUser?.uid !== user?.uid) {
    selectedPayPalPackageId = "";
    paypalConfig = null;
  }
  if (currentUser && currentUser.uid !== user?.uid) {
    providerCredentials = [];
    updateCreditBalance(null);
    creditHistoryRequestId += 1;
    creditHistoryStatus.textContent = user ? "새 계정의 코인 내역을 불러옵니다." : "로그인 후 코인 내역을 확인할 수 있습니다.";
    renderCreditHistory([]);
    refreshCreditHistoryButton.disabled = !user;
  }
  currentUser = user;
  accountAuthButton.hidden = Boolean(user);
  accountLogoutButton.hidden = !user;
  accountStatus.textContent = user ? getAccountDisplayName(user) : "로그인되지 않음";
  if (!user) {
    updateCreditBalance(null);
    jobChargePanel.hidden = true;
    paypalConfig = null;
    paypalPaymentStatus.textContent = "Google 로그인 후 PayPal 충전 상태를 확인할 수 있습니다.";
    renderPayPalPackages();
  }
  updateProviderRouting();
  renderProviderCredentials();
}

function getAccountDisplayName(user) {
  if (firebaseClient?.isAdminLoginAccount(user)) return "관리자";
  return user.displayName || user.email || "Google 계정";
}

function updateAdminGrantAction() {
  adminGrantButton.disabled = !adminAuthorized || !selectedAdminMember || selectedAdminMember.disabled;
}

function resetAdminConsole(message) {
  adminAuthorized = false;
  adminMembers = [];
  adminPageTokens = [null];
  adminPageIndex = 0;
  adminNextPageToken = null;
  selectedAdminMember = null;
  pendingAdminGrant = null;
  adminPasswordInput.value = "";
  adminTargetUidInput.value = "";
  adminSelectedUser.textContent = "먼저 계정 목록에서 지급 대상을 선택하세요.";
  adminConsole.hidden = true;
  adminLoginForm.hidden = false;
  adminMemberList.replaceChildren(Object.assign(document.createElement("p"), {
    className: "empty-state",
    textContent: "관리자 권한 확인 후 계정 목록이 표시됩니다."
  }));
  adminPageStatus.textContent = "1페이지";
  adminPreviousPageButton.disabled = true;
  adminNextPageButton.disabled = true;
  adminGrantStatus.textContent = "";
  adminLoginStatus.textContent = message || "관리자 로그인이 필요합니다.";
  updateAdminGrantAction();
}

function renderAdminMembers() {
  const query = adminMemberSearchInput.value.trim().toLocaleLowerCase(getUiLanguage() === "en" ? "en-US" : "ko-KR");
  const filtered = adminMembers.filter((member) => [member.displayName, member.email, member.uid]
    .some((value) => String(value || "").toLocaleLowerCase(getUiLanguage() === "en" ? "en-US" : "ko-KR").includes(query)));
  if (!filtered.length) {
    adminMemberList.replaceChildren(Object.assign(document.createElement("p"), {
      className: "empty-state",
      textContent: adminMembers.length ? "현재 페이지에서 일치하는 계정을 찾지 못했습니다." : "가입 계정이 없습니다."
    }));
    return;
  }

  const rows = filtered.map((member) => {
    const row = document.createElement("article");
    row.className = "admin-member-row";
    const details = document.createElement("div");
    details.className = "admin-member-details";
    const name = document.createElement("strong");
    name.textContent = member.displayName || member.email || "이름 없는 계정";
    const email = document.createElement("span");
    email.textContent = `${member.email || "이메일 없음"} · UID ${member.uid}`;
    const balance = document.createElement("em");
    balance.textContent = `${formatUsageCount(member.balance)} 코인${member.disabled ? " · 비활성 계정" : ""}`;
    details.append(name, email, balance);
    const select = document.createElement("button");
    select.className = "button button-secondary";
    select.type = "button";
    select.textContent = member.disabled ? "계정 비활성" : "지급 대상 선택";
    select.disabled = member.disabled;
    select.dataset.adminSelectUid = member.uid;
    row.append(details, select);
    return row;
  });
  adminMemberList.replaceChildren(...rows);
}

async function loadAdminMemberPage(pageToken = null, pageIndex = 0, resetPages = false) {
  if (!firebaseClient || !currentUser || !firebaseClient.isAdminLoginAccount(currentUser)) {
    resetAdminConsole("관리자 권한을 확인할 수 없습니다.");
    return;
  }
  adminRefreshUsersButton.disabled = true;
  adminLoginStatus.textContent = "회원 목록을 불러오고 있습니다.";
  try {
    const result = await firebaseClient.call("listAdminUsers", { pageToken });
    adminAuthorized = true;
    adminMembers = Array.isArray(result.users) ? result.users : [];
    adminNextPageToken = result.nextPageToken || null;
    if (resetPages) adminPageTokens = [null];
    adminPageIndex = pageIndex;
    if (adminNextPageToken) adminPageTokens[pageIndex + 1] = adminNextPageToken;
    adminLoginForm.hidden = true;
    adminConsole.hidden = false;
    adminLoginStatus.textContent = "관리자 로그인 완료";
    adminPageStatus.textContent = `${pageIndex + 1}페이지 · ${adminMembers.length}명`;
    adminPreviousPageButton.disabled = pageIndex === 0;
    adminNextPageButton.disabled = !adminNextPageToken;
    renderAdminMembers();
    updateAdminGrantAction();
  } catch (error) {
    const code = String(error.code || "").split("/").pop();
    if (code === "permission-denied" || code === "unauthenticated") {
      resetAdminConsole("관리자 로그인을 확인할 수 없습니다.");
    } else {
      adminLoginStatus.textContent = "회원 목록을 불러오지 못했습니다.";
    }
  } finally {
    adminRefreshUsersButton.disabled = false;
  }
}

function formatPayPalPackageAmount(amountMinor) {
  if (!paypalConfig) return "";
  const amount = amountMinor / (10 ** paypalConfig.currencyExponent);
  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: paypalConfig.currency
  }).format(amount);
}

function formatCoinCount(value) {
  return new Intl.NumberFormat(getUiLanguage() === "en" ? "en-US" : "ko-KR").format(value);
}

function renderPayPalPackages() {
  const packages = paypalConfig?.enabled && Array.isArray(paypalConfig.packages)
    ? paypalConfig.packages
    : [];
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "충전 상품 선택";
  const options = packages.map((product) => {
    const option = document.createElement("option");
    option.value = product.id;
    option.textContent = `${product.label} · ${getPayPalPackageSummary(product, formatPayPalPackageAmount(product.amountMinor), getUiLanguage() === "en")}`;
    return option;
  });
  paypalPackageSelect.replaceChildren(placeholder, ...options);
  selectedPayPalPackageId = getSelectedPayPalPackage(packages, selectedPayPalPackageId)?.id || "";
  paypalPackageSelect.value = selectedPayPalPackageId;
  paypalPackageSelect.disabled = packages.length === 0;

  if (!paypalConfig?.enabled) {
    coinPackageList.replaceChildren(Object.assign(document.createElement("p"), {
      className: "empty-state",
      textContent: "PayPal 가맹점 설정이 아직 완료되지 않았습니다."
    }));
    return;
  }

  renderSelectedPayPalPackage();
}

function renderSelectedPayPalPackage() {
  const product = getSelectedPayPalPackage(paypalConfig?.packages, selectedPayPalPackageId);
  if (!product) {
    coinPackageList.replaceChildren(Object.assign(document.createElement("p"), {
      className: "empty-state",
      textContent: "상품을 선택하면 결제를 진행할 수 있습니다."
    }));
    return;
  }

  const card = document.createElement("article");
  card.className = "coin-package-card";
  const isEnglish = getUiLanguage() === "en";
  const baseCoins = Number.isSafeInteger(product.coins) && product.coins > 0 ? product.coins : 0;
  const bonusCoins = Number.isSafeInteger(product.bonusCoins) && product.bonusCoins > 0 ? product.bonusCoins : 0;
  const totalCoins = baseCoins + bonusCoins;
  card.setAttribute("aria-label", getPayPalPackageSummary(
    product,
    formatPayPalPackageAmount(product.amountMinor),
    isEnglish
  ));

  const header = document.createElement("div");
  header.className = "coin-package-header";
  const name = document.createElement("strong");
  name.className = "coin-package-name";
  name.textContent = product.label;
  header.append(name);
  if (bonusCoins > 0) {
    const badge = document.createElement("span");
    badge.className = "coin-package-bonus-badge";
    badge.textContent = isEnglish
      ? `+${formatCoinCount(bonusCoins)} BONUS`
      : `+${formatCoinCount(bonusCoins)} 할인 코인`;
    header.append(badge);
  }

  const total = document.createElement("div");
  total.className = "coin-package-total";
  const totalLabel = document.createElement("span");
  totalLabel.className = "coin-package-total-label";
  totalLabel.textContent = isEnglish ? "TOTAL COINS" : "총 지급 코인";
  const totalValue = document.createElement("div");
  totalValue.className = "coin-package-total-value";
  const totalAmount = document.createElement("strong");
  totalAmount.textContent = formatCoinCount(totalCoins);
  const totalUnit = document.createElement("span");
  totalUnit.textContent = isEnglish ? "coins" : "코인";
  totalValue.append(totalAmount, totalUnit);
  total.append(totalLabel, totalValue);

  const breakdown = document.createElement("div");
  breakdown.className = "coin-package-breakdown";
  const base = document.createElement("span");
  base.textContent = isEnglish ? `${formatCoinCount(baseCoins)} base` : `기본 ${formatCoinCount(baseCoins)}`;
  breakdown.append(base);
  if (bonusCoins > 0) {
    const plus = document.createElement("b");
    plus.setAttribute("aria-hidden", "true");
    plus.textContent = "+";
    const bonus = document.createElement("span");
    bonus.className = "coin-package-bonus-detail";
    bonus.textContent = isEnglish
      ? `Opening special ${formatCoinCount(bonusCoins)} bonus`
      : `오픈기념 추가 ${formatCoinCount(bonusCoins)}`;
    breakdown.append(plus, bonus);
  }

  const price = document.createElement("div");
  price.className = "coin-package-price";
  const priceLabel = document.createElement("span");
  priceLabel.textContent = isEnglish ? "Amount due" : "결제 금액";
  const priceAmount = document.createElement("strong");
  priceAmount.textContent = formatPayPalPackageAmount(product.amountMinor);
  price.append(priceLabel, priceAmount);

  const button = document.createElement("div");
  button.className = "paypal-button-container";
  button.id = `paypal-button-${product.id}`;
  card.append(header, total, breakdown, price, button);
  coinPackageList.replaceChildren(card);
}

function loadPayPalSdk() {
  if (window.paypal?.Buttons) return Promise.resolve(window.paypal);
  if (paypalSdkPromise) return paypalSdkPromise;
  paypalSdkPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(paypalConfig.clientId)}&currency=${encodeURIComponent(paypalConfig.currency)}&intent=capture&components=buttons`;
    script.async = true;
    script.onload = () => window.paypal?.Buttons
      ? resolve(window.paypal)
      : reject(new Error("PayPal checkout buttons did not initialize."));
    script.onerror = () => {
      script.remove();
      reject(new Error("PayPal checkout SDK could not be loaded."));
    };
    document.head.append(script);
  }).catch((error) => {
    paypalSdkPromise = null;
    throw error;
  });
  return paypalSdkPromise;
}

async function renderPayPalButtons(packageId) {
  const product = getSelectedPayPalPackage(paypalConfig?.packages, packageId);
  if (!product) return;
  const paypal = await loadPayPalSdk();
  if (!currentUser || selectedPayPalPackageId !== product.id) return;
  const container = document.getElementById(`paypal-button-${product.id}`);
  if (!container?.isConnected) return;
  const button = paypal.Buttons({
    style: { layout: "vertical", shape: "rect", label: "paypal", height: 36 },
    createOrder: async () => {
      if (!currentUser || !firebaseClient) throw new Error("Google login is required.");
      const order = await firebaseClient.call("createPayPalOrder", {
        requestId: crypto.randomUUID(),
        packageId: product.id
      });
      return order.orderId;
    },
    onApprove: async (data) => {
      paypalPaymentStatus.textContent = "PayPal 결제를 서버에서 확인하고 있습니다.";
      try {
        const result = await firebaseClient.call("capturePayPalOrder", { orderId: data.orderID });
        updateCreditBalance(result.balance);
        await loadCreditHistory();
        const paidCoins = result.paidCoins ?? product.coins;
        const bonusCoins = result.bonusCoins ?? 0;
        paypalPaymentStatus.textContent = getUiLanguage() === "en"
          ? `${result.coins} coins credited (${paidCoins} package coins + ${bonusCoins} opening-special bonus).`
          : `${result.coins} 코인 지급 완료 (충전 ${paidCoins} + 오픈기념 할인 지급 ${bonusCoins}).`;
      } catch (error) {
        paypalPaymentStatus.textContent = `결제 완료 여부를 서버에서 확인하지 못했습니다. 다시 상태를 확인해 주세요: ${error.message}`;
      }
    },
    onCancel: () => {
      paypalPaymentStatus.textContent = "PayPal 결제가 취소되었습니다. 코인은 지급되지 않았습니다.";
    },
    onError: () => {
      paypalPaymentStatus.textContent = "PayPal 결제를 시작하지 못했습니다. 결제 설정과 네트워크를 확인해 주세요.";
    }
  });
  if (button.isEligible()) await button.render(container);
}

async function loadPayPalConfiguration() {
  if (!currentUser || !firebaseClient) return;
  paypalPaymentStatus.textContent = "PayPal 충전 설정을 확인하고 있습니다.";
  try {
    paypalConfig = await firebaseClient.call("getPayPalConfig", {});
    openingPromoNotes.forEach((note) => {
      note.hidden = paypalConfig.openingBonusEnabled !== true;
    });
    if (!paypalConfig.enabled) {
      paypalPaymentStatus.textContent = "충전은 현재 사용할 수 없습니다.";
      renderPayPalPackages();
      return;
    }
    renderPayPalPackages();
    paypalPaymentStatus.textContent = "충전 상품을 선택하세요.";
  } catch (error) {
    paypalPaymentStatus.textContent = "충전 정보를 불러오지 못했습니다.";
    renderPayPalPackages();
  }
}

paypalPackageSelect.addEventListener("change", async () => {
  selectedPayPalPackageId = paypalPackageSelect.value;
  renderSelectedPayPalPackage();
  if (!selectedPayPalPackageId) {
    paypalPaymentStatus.textContent = "충전 상품을 선택하세요.";
    return;
  }
  paypalPaymentStatus.textContent = "PayPal 결제 버튼을 준비하고 있습니다.";
  try {
    await renderPayPalButtons(selectedPayPalPackageId);
    if (getSelectedPayPalPackage(paypalConfig?.packages, selectedPayPalPackageId)) {
      paypalPaymentStatus.textContent = "PayPal 결제 완료 후 코인이 지급됩니다.";
    }
  } catch {
    paypalPaymentStatus.textContent = "PayPal 버튼을 불러오지 못했습니다.";
  }
});

async function connectFirebaseAccount() {
  try {
    firebaseClient = await initializeFirebaseClient();
    if (!firebaseClient.configured) {
      accountStatus.textContent = "Firebase 설정 필요";
      aiSettingsStatus.textContent = firebaseClient.message;
      accountAuthButton.title = firebaseClient.message;
      return;
    }
    accountStatus.textContent = "Google 로그인 확인 중…";
    firebaseClient.onAuthStateChanged(async (user) => {
      updateAccountUi(user);
      if (!user) {
        resetAdminConsole("관리자 로그인이 필요합니다.");
        providerCredentials = [];
        updateCreditBalance(null);
        await loadCreditHistory();
        jobChargePanel.hidden = true;
        updateProviderRouting();
        renderProviderCredentials();
        aiSettingsStatus.textContent = "계정에 공급자 키를 저장하려면 Google 로그인 후 등록하세요.";
        return;
      }
      if (firebaseClient.isAdminLoginAccount(user)) {
        await loadAdminMemberPage(null, 0, true);
      } else {
        resetAdminConsole("관리자 권한이 없습니다.");
      }
      try {
        await refreshProviderCredentials();
        aiSettingsStatus.textContent = "인증된 계정 키 목록을 불러왔습니다. 키 원문은 서버에서 반환하지 않습니다.";
      } catch (error) {
        aiSettingsStatus.textContent = `키 목록을 불러오지 못했습니다: ${error.message}`;
      }
      try {
        const account = await firebaseClient.call("getCreditBalance", {});
        updateCreditBalance(account.balance);
      } catch (error) {
        accountStatus.textContent = `${getAccountDisplayName(user)} · 잔액 조회 실패`;
        aiSettingsStatus.textContent = `계정 코인 잔액을 불러오지 못했습니다: ${error.message}`;
      }
      await loadCreditHistory();
      await loadPayPalConfiguration();
    });
  } catch (error) {
    accountStatus.textContent = "Firebase 연결 실패";
    aiSettingsStatus.textContent = `Firebase 초기화에 실패했습니다: ${error.message}`;
  }
}

accountAuthButton.addEventListener("click", async () => {
  if (!firebaseClient || !firebaseClient.configured) {
    aiSettingsStatus.textContent = firebaseClient?.message || "firebase-config.js에 Firebase 웹 설정을 입력한 뒤 다시 시도하세요.";
    return;
  }
  accountAuthButton.disabled = true;
  try {
    await firebaseClient.signInWithGoogle();
  } catch (error) {
    aiSettingsStatus.textContent = `Google 로그인에 실패했습니다: ${error.message}`;
  } finally {
    accountAuthButton.disabled = false;
  }
});

adminLoginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isAdminLoginAttemptBlocked(adminLoginInProgress, adminLoginCooldownUntil)) return;
  if (!firebaseClient || !firebaseClient.configured) {
    adminLoginStatus.textContent = "로그인을 사용할 수 없습니다.";
    return;
  }
  const password = adminPasswordInput.value;
  adminLoginInProgress = true;
  adminPasswordInput.disabled = true;
  adminLoginButton.disabled = true;
  adminLoginStatus.textContent = "로그인 중…";
  let loginFailed = false;
  try {
    await firebaseClient.signInWithAdminPassword(password);
    adminLoginStatus.textContent = "로그인 완료";
  } catch {
    loginFailed = true;
    adminLoginStatus.textContent = "로그인에 실패했습니다. 3초 후 다시 시도해 주세요.";
  } finally {
    adminPasswordInput.value = "";
    adminLoginInProgress = false;
    if (loginFailed) {
      adminLoginCooldownUntil = Date.now() + ADMIN_LOGIN_COOLDOWN_MS;
      window.setTimeout(() => {
        if (isAdminLoginAttemptBlocked(adminLoginInProgress, adminLoginCooldownUntil)) return;
        adminPasswordInput.disabled = false;
        adminLoginButton.disabled = false;
        adminLoginStatus.textContent = "로그인에 실패했습니다.";
      }, ADMIN_LOGIN_COOLDOWN_MS);
    } else {
      adminPasswordInput.disabled = false;
      adminLoginButton.disabled = false;
    }
  }
});

adminRefreshUsersButton.addEventListener("click", () => {
  loadAdminMemberPage(adminPageTokens[adminPageIndex] || null, adminPageIndex);
});

adminMemberSearchInput.addEventListener("input", renderAdminMembers);

adminPreviousPageButton.addEventListener("click", () => {
  if (adminPageIndex < 1) return;
  const pageIndex = adminPageIndex - 1;
  loadAdminMemberPage(adminPageTokens[pageIndex] || null, pageIndex);
});

adminNextPageButton.addEventListener("click", () => {
  if (!adminNextPageToken) return;
  const pageIndex = adminPageIndex + 1;
  adminPageTokens[pageIndex] = adminNextPageToken;
  loadAdminMemberPage(adminNextPageToken, pageIndex);
});

adminMemberList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-admin-select-uid]");
  if (!button || !adminAuthorized) return;
  selectedAdminMember = adminMembers.find((member) => member.uid === button.dataset.adminSelectUid) || null;
  if (!selectedAdminMember) return;
  adminTargetUidInput.value = selectedAdminMember.uid;
  adminSelectedUser.textContent = `${selectedAdminMember.displayName || selectedAdminMember.email || "이름 없는 계정"} · ${selectedAdminMember.email || selectedAdminMember.uid} · 현재 ${formatUsageCount(selectedAdminMember.balance)} 코인`;
  adminGrantStatus.textContent = "";
  updateAdminGrantAction();
});

adminGrantForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!adminAuthorized || !selectedAdminMember || !firebaseClient) return;
  const targetUid = selectedAdminMember.uid;
  const amount = Number(adminCoinAmountInput.value);
  const reason = adminGrantReasonInput.value.trim();
  if (!Number.isSafeInteger(amount) || amount < 1 || amount > 1_000_000) {
    adminGrantStatus.textContent = "지급 코인은 1~1,000,000 사이의 정수로 입력해 주세요.";
    adminCoinAmountInput.focus();
    return;
  }
  if (reason.length < 3 || reason.length > 200) {
    adminGrantStatus.textContent = "지급 사유는 3~200자로 입력해 주세요.";
    adminGrantReasonInput.focus();
    return;
  }
  const draft = JSON.stringify({ targetUid: selectedAdminMember.uid, amount, reason });
  if (!window.confirm(`${selectedAdminMember.email || selectedAdminMember.uid} 계정에 ${formatUsageCount(amount)} 코인을 지급할까요?\n사유: ${reason}`)) return;
  if (!pendingAdminGrant || pendingAdminGrant.draft !== draft) {
    pendingAdminGrant = { draft, requestId: crypto.randomUUID() };
  }

  adminGrantButton.disabled = true;
  adminGrantStatus.textContent = "서버에서 계정 권한·잔액·원장을 확인하고 있습니다.";
  try {
    const result = await firebaseClient.call("grantAdminCoins", {
      targetUid,
      amount,
      reason,
      requestId: pendingAdminGrant.requestId
    });
    pendingAdminGrant = null;
    adminGrantStatus.textContent = `${formatUsageCount(result.amount)} 코인 지급 완료${result.duplicate ? " (중복 요청은 한 번만 반영됨)" : ""} · 새 잔액 ${formatUsageCount(result.balance)} 코인`;
    adminCoinAmountInput.value = "";
    adminGrantReasonInput.value = "";
    await loadAdminMemberPage(adminPageTokens[adminPageIndex] || null, adminPageIndex);
    if (currentUser?.uid === targetUid) {
      updateCreditBalance(result.balance);
      await loadCreditHistory();
    }
    const refreshedMember = adminMembers.find((member) => member.uid === targetUid);
    if (refreshedMember) {
      selectedAdminMember = refreshedMember;
      adminSelectedUser.textContent = `${refreshedMember.displayName || refreshedMember.email || "이름 없는 계정"} · ${refreshedMember.email || refreshedMember.uid} · 현재 ${formatUsageCount(refreshedMember.balance)} 코인`;
    }
  } catch (error) {
    adminGrantStatus.textContent = `코인을 지급하지 못했습니다. 다시 시도하면 같은 요청 ID로 중복 지급을 방지합니다: ${error.message}`;
  } finally {
    updateAdminGrantAction();
  }
});

accountLogoutButton.addEventListener("click", async () => {
  try {
    await firebaseClient.signOut();
  } catch (error) {
    aiSettingsStatus.textContent = `로그아웃에 실패했습니다: ${error.message}`;
  }
});

refreshCreditHistoryButton.addEventListener("click", loadCreditHistory);

speechProviderSelect.addEventListener("change", () => {
  providerRouting.speech = speechProviderSelect.value;
  saveProviderRouting();
  updateProviderRouting();
});

translationProviderSelect.addEventListener("change", () => {
  providerRouting.translation = translationProviderSelect.value;
  saveProviderRouting();
  updateProviderRouting();
});

saveAiSettingsButton.addEventListener("click", async () => {
  const apiKey = providerApiKeyInput.value.trim();
  if (!apiKey) {
    aiSettingsStatus.textContent = "저장할 공급자 API 키를 입력해 주세요.";
    providerApiKeyInput.focus();
    return;
  }
  if (!isSafeApiKey(apiKey)) {
    aiSettingsStatus.textContent = "API 키에 사용할 수 없는 문자가 있습니다. 공급자 콘솔에서 키를 다시 복사해 주세요.";
    providerApiKeyInput.focus();
    return;
  }
  if (!currentUser || !firebaseClient) {
    aiSettingsStatus.textContent = "먼저 Google 계정으로 로그인해 주세요.";
    accountAuthButton.focus();
    return;
  }
  if (!providerKeyStorageConsent.checked) {
    aiSettingsStatus.textContent = "API 키를 서버에 저장하려면 동의 확인란을 선택해 주세요.";
    providerKeyStorageConsent.focus();
    return;
  }
  const provider = providerSelect.value;
  const label = providerLabelInput.value.trim() || `${providerLabels[provider]} 키`;
  saveAiSettingsButton.disabled = true;
  try {
    await firebaseClient.call("saveProviderCredential", {
      provider,
      label,
      apiKey,
      consent: true,
      consentPolicyVersion: PROVIDER_KEY_CONSENT_POLICY_VERSION
    });
    providerApiKeyInput.value = "";
    providerLabelInput.value = "";
    aiSettingsStatus.textContent = `${providerLabels[provider]} 키를 계정에 저장했습니다. 키 원문은 브라우저로 다시 전달되지 않습니다.`;
    await refreshProviderCredentials();
  } catch (error) {
    aiSettingsStatus.textContent = `공급자 키를 저장하지 못했습니다: ${error.message}`;
  } finally {
    saveAiSettingsButton.disabled = false;
  }
});

providerCredentialList.addEventListener("click", async (event) => {
  const actionButton = event.target.closest("button[data-action]");
  if (!actionButton || !firebaseClient) return;
  const credentialId = actionButton.dataset.credentialId;
  const action = actionButton.dataset.action;
  if (action === "delete" && !window.confirm("이 계정의 공급자 키를 삭제할까요?")) return;
  actionButton.disabled = true;
  try {
    const functionName = action === "select" ? "selectProviderCredential" : "deleteProviderCredential";
    await firebaseClient.call(functionName, { credentialId });
    await refreshProviderCredentials();
    aiSettingsStatus.textContent = action === "select" ? "공급자 키를 선택했습니다." : "공급자 키를 삭제했습니다.";
  } catch (error) {
    aiSettingsStatus.textContent = `공급자 키를 ${action === "select" ? "선택" : "삭제"}하지 못했습니다: ${error.message}`;
  }
});

connectFirebaseAccount();

function populateLanguageOptions(select, { placeholder, autoDetect = false } = {}) {
  select.replaceChildren();
  if (autoDetect) {
    const option = document.createElement("option");
    option.value = "auto";
    option.textContent = "자동 감지 · 선택한 음성 AI";
    option.selected = true;
    select.append(option);
  } else {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = placeholder;
    option.disabled = true;
    option.selected = true;
    select.append(option);
  }

  const orderedCommonLanguageCodes = [...new Set([getSystemLanguageCode(), ...commonLanguageCodes])];
  const commonLanguages = new Set(orderedCommonLanguageCodes);
  const groups = [
    {
      label: getUiLanguage() === "en" ? "Common languages" : "자주 사용하는 언어",
      languages: orderedCommonLanguageCodes.map((code) => getLanguageByCode(code)).filter(Boolean)
    },
    {
      label: getUiLanguage() === "en" ? "All other languages (A-Z)" : "그 외 언어 (A-Z)",
      languages: supportedLanguages
        .filter((language) => !commonLanguages.has(language.code))
        .sort((left, right) => left.name.localeCompare(right.name, "en"))
    }
  ];

  for (const group of groups) {
    const optgroup = document.createElement("optgroup");
    optgroup.label = group.label;
    for (const language of group.languages) {
      const option = document.createElement("option");
      option.value = language.code;
      option.textContent = getLanguageLabel(language.code, getUiLanguage());
      optgroup.append(option);
    }
    select.append(optgroup);
  }
}

function getSystemLanguageCode() {
  const systemLanguages = [...(navigator.languages || []), navigator.language]
    .filter(Boolean)
    .map((language) => language.replace("_", "-").split("-")[0].toLowerCase());
  return systemLanguages.find((code) => getLanguageByCode(code)) || "en";
}

populateLanguageOptions(transcriptionLanguage, { autoDetect: true });
populateLanguageOptions(subtitleTargetLanguage, { placeholder: "변환 언어 선택" });
subtitleTargetLanguage.value = getSystemLanguageCode();

function updateTranscriptionLanguageStatus() {
  if (transcriptionLanguage.value === "auto") {
    detectedLanguageStatus.textContent = `${providerLabels[providerRouting.speech]}가 원본 음성 언어를 자동 감지합니다.`;
  } else {
    detectedLanguageStatus.textContent = `수동 선택: ${getLanguageLabel(transcriptionLanguage.value, getUiLanguage())}.`;
  }
  updateSubtitleTranslationSettings();
}

function updateSubtitleTranslationSettings() {
  const sourceCode = transcriptionLanguage.value;
  const targetCode = subtitleTargetLanguage.value;

  if (sourceCode === "auto") {
    subtitleTranslationNote.textContent = `${providerLabels[providerRouting.speech]}가 원본 언어를 감지하고 ${providerLabels[providerRouting.translation]}가 SRT 대사를 번역합니다.`;
  } else if (sourceCode === targetCode) {
    subtitleTranslationNote.textContent = `${getLanguageLabel(sourceCode, getUiLanguage())} 음성 자막을 생성하고 언어가 같아 번역 API 호출은 생략합니다.`;
  } else {
    subtitleTranslationNote.textContent = `${providerLabels[providerRouting.speech]}가 ${getLanguageLabel(sourceCode, getUiLanguage())}를 인식하고 ${providerLabels[providerRouting.translation]}가 ${getLanguageLabel(targetCode, getUiLanguage())} 자막으로 번역합니다.`;
  }
}

function setSubtitleConversionControlsDisabled(disabled) {
  transcriptionLanguage.disabled = disabled;
  subtitleTargetLanguage.disabled = disabled;
  if (disabled) {
    speechProviderSelect.disabled = true;
    translationProviderSelect.disabled = true;
  } else {
    updateProviderRouting();
  }
}

function showDetectedLanguage(code) {
  transcriptionLanguage.value = code;
  const languageLabel = getLanguageLabel(code, getUiLanguage());
  detectedLanguageStatus.textContent = `${providerLabels[providerRouting.speech]} 자동 감지: ${languageLabel}.`;
  updateSubtitleTranslationSettings();
}

transcriptionLanguage.addEventListener("change", () => {
  for (const entry of videos) {
    if (entry.pendingTranscription
        && entry.pendingTranscription.languageCode !== transcriptionLanguage.value) {
      const pending = entry.pendingTranscription;
      pending.languageCode = transcriptionLanguage.value === "auto"
        ? null
        : transcriptionLanguage.value;
      pending.requestedSourceLanguage = transcriptionLanguage.value;
      pending.jobId = crypto.randomUUID();
      pending.jobStarted = false;
      pending.jobCompleted = false;
      pending.transcriptions = [];
      pending.segments = [];
      pending.complete = false;
      pending.srtText = "";
      pending.chargeQuote = null;
      pending.chargeStatus = "unconfirmed";
    }
  }
  updateTranscriptionLanguageStatus();
});
subtitleTargetLanguage.addEventListener("change", () => {
  for (const entry of videos) {
    if (entry.pendingTranscription
        && entry.pendingTranscription.targetLanguageCode !== subtitleTargetLanguage.value) {
      entry.pendingTranscription.targetLanguageCode = subtitleTargetLanguage.value;
      entry.pendingTranscription.segments = [];
      entry.pendingTranscription.complete = false;
      entry.pendingTranscription.srtText = "";
      entry.pendingTranscription.chargeQuote = null;
      const charged = entry.pendingTranscription.chargeStatus === "charged";
      entry.pendingTranscription.chargeStatus = "unconfirmed";
      entry.pendingTranscription.jobCompleted = false;
      if (charged) {
        entry.pendingTranscription.transcriptions = [];
        entry.pendingTranscription.jobId = crypto.randomUUID();
        entry.pendingTranscription.jobStarted = false;
      }
    }
  }
  updateSubtitleTranslationSettings();
});
document.addEventListener("subio-language-change", () => {
  const sourceLanguage = transcriptionLanguage.value;
  const targetLanguage = subtitleTargetLanguage.value;
  populateLanguageOptions(transcriptionLanguage, { autoDetect: true });
  populateLanguageOptions(subtitleTargetLanguage, { placeholder: "변환 언어 선택" });
  transcriptionLanguage.value = sourceLanguage;
  subtitleTargetLanguage.value = targetLanguage;
  updateTranscriptionLanguageStatus();
  updateSubtitleTranslationSettings();
  updateCreditBalance(creditBalance);
  renderCreditHistory(creditHistoryEntries);
  renderVideos();
});
function formatBytes(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function createVideoEntry(file) {
  return {
    id: crypto.randomUUID(),
    file,
    subtitles: [],
    processing: false,
    pendingTranscription: null,
    progressMessage: "",
    startedAt: null,
    etaSeconds: null,
    etaUpdatedAt: null
  };
}

function isVideoFile(file) {
  return file.type.startsWith("video/") || /\.(mp4|m4v|mov|webm|avi|mkv|mpeg|mpg|wmv)$/i.test(file.name);
}

function renderVideos() {
  videoCount.textContent = `${videos.length}개`;
  videoList.replaceChildren();

  if (!videos.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "아직 영상이 없어요. 위에서 파일을 열어보세요.";
    videoList.append(empty);
    return;
  }

  videos.forEach((entry) => {
    const row = document.createElement("div");
    row.className = `video-item${entry.id === activeVideoId ? " selected" : ""}`;

    const select = document.createElement("button");
    select.type = "button";
    select.className = "video-select";
    select.setAttribute("aria-label", `${entry.file.name} 선택`);
    select.disabled = conversionInProgress && entry.id !== activeVideoId;
    const thumb = document.createElement("span");
    thumb.className = "video-thumb";
    thumb.setAttribute("aria-hidden", "true");
    thumb.textContent = "▶";

    const info = document.createElement("span");
    info.className = "video-info";
    const name = document.createElement("strong");
    name.textContent = entry.file.name;
    const size = document.createElement("small");
    const aiConfigured = currentUser && hasSelectedCredential(providerRouting.speech);
    size.textContent = entry.progressMessage || formatBytes(entry.file.size);
    info.append(name, size);

    const badge = document.createElement("span");
    badge.className = `video-badge${entry.subtitles.length ? " has-subtitles" : ""}`;
    badge.textContent = entry.subtitles.length ? "자막 있음" : "자막 없음";

    select.append(thumb, info, badge);
    select.addEventListener("click", () => selectVideo(entry.id));

    const actions = document.createElement("div");
    actions.className = "video-item-actions";
    const generate = document.createElement("button");
    generate.type = "button";
    generate.className = "video-action";
    generate.textContent = !WEB_SUBTITLE_CONVERSION_ENABLED
      ? getUiLanguage() === "en" ? "Use Android APK" : "Android APK에서 사용"
      : entry.processing
      ? "변환 중…"
      : !aiConfigured
        ? "AI 설정"
        : entry.subtitles.length ? "다시 변환" : "변환 시작";
    generate.disabled = !WEB_SUBTITLE_CONVERSION_ENABLED || conversionInProgress;
    generate.title = !currentUser
      ? "변환하려면 먼저 Google 계정으로 로그인하세요."
      : !aiConfigured
        ? `${providerLabels[providerRouting.speech]} 음성 키를 계정에 추가하세요.`
        : "";
    generate.addEventListener("click", () => runSubtitleGeneration(entry.id));

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "video-delete";
    remove.setAttribute("aria-label", `${entry.file.name} 삭제`);
    remove.title = "목록에서 삭제";
    remove.textContent = "×";
    remove.disabled = entry.processing;
    remove.addEventListener("click", () => removeVideo(entry.id));

    actions.append(generate, remove);
    row.append(select, actions);
    videoList.append(row);
  });
}

function formatDuration(seconds) {
  const totalSeconds = Math.max(0, Math.ceil(seconds));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainder = totalSeconds % 60;
  return hours
    ? `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`
    : `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

function updateConversionStatus(entry) {
  if (entry.id !== activeVideoId || !entry.startedAt) return;

  const elapsedSeconds = (Date.now() - entry.startedAt) / 1000;
  const details = [`경과 ${formatDuration(elapsedSeconds)}`];
  if (Number.isFinite(entry.etaSeconds) && Number.isFinite(entry.etaUpdatedAt)) {
    const remainingSeconds = Math.max(0, entry.etaSeconds - (Date.now() - entry.etaUpdatedAt) / 1000);
    details.push(`예상 남은 시간 ${formatDuration(remainingSeconds)}`);
  }
  subtitleStatus.textContent = [entry.progressMessage, ...details].filter(Boolean).join(" · ");
}

function updateSubtitleMenu(entry) {
  subtitleSelect.replaceChildren();
  const noSubtitle = document.createElement("option");
  noSubtitle.value = "";
  noSubtitle.textContent = entry.subtitles.length ? "자막 끄기" : "자막 없음";
  subtitleSelect.append(noSubtitle);

  entry.subtitles.forEach((subtitle, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.dataset.noTranslate = "true";
    option.textContent = subtitle.name;
    subtitleSelect.append(option);
  });

  subtitleSelect.disabled = !entry.subtitles.length;
  subtitleInput.disabled = false;
  subtitleStatus.textContent = entry.subtitles.length
    ? `${entry.subtitles.length}개 자막 · 목록에서 언어를 선택하세요.`
    : `자막 없음 · ${providerLabels[providerRouting.speech]}로 원어 자막을 만들 수 있어요.`;
  updateSubtitleDownloadButton(entry);
  updateJobChargePanel(entry);
}

function updateSubtitleDownloadButton(entry) {
  const selectedIndex = Number.parseInt(subtitleSelect.value, 10);
  const selectedSubtitle = entry && Number.isInteger(selectedIndex)
    ? entry.subtitles[selectedIndex]
    : null;
  const chargeConfirmed = !selectedSubtitle?.requiresCharge || selectedSubtitle.chargeStatus === "charged";
  const canDownload = Boolean(selectedSubtitle && selectedSubtitle.srtBlob && chargeConfirmed);
  downloadSubtitleButton.hidden = !canDownload;
  downloadSubtitleButton.disabled = !canDownload;
  downloadSubtitleButton.title = selectedSubtitle && !chargeConfirmed
    ? "코인 차감 확정 후 SRT를 다운로드할 수 있습니다."
    : canDownload ? `SRT 다운로드: ${selectedSubtitle.name}` : "";
}

function downloadSrt(fileName, blob) {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = fileName;
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

function selectVideo(id) {
  const entry = videos.find((video) => video.id === id);
  if (!entry || (conversionInProgress && id !== activeVideoId)) return;

  activeVideoId = id;
  playerMessage.textContent = "";
  activeVideoName.textContent = entry.file.name;
  playerPlaceholder.classList.add("hidden");

  if (playerObjectUrl) URL.revokeObjectURL(playerObjectUrl);
  playerObjectUrl = URL.createObjectURL(entry.file);
  videoPlayer.src = playerObjectUrl;
  updateSubtitleMenu(entry);
  updateJobChargePanel(entry);
  renderVideos();
  attachSelectedSubtitle();
}

function removeVideo(id) {
  const index = videos.findIndex((entry) => entry.id === id);
  if (index < 0 || videos[index].processing) return;

  const [entry] = videos.splice(index, 1);

  if (activeVideoId === id) {
    if (playerObjectUrl) URL.revokeObjectURL(playerObjectUrl);
    if (activeTrackUrl) URL.revokeObjectURL(activeTrackUrl);
    playerObjectUrl = null;
    activeTrackUrl = null;
    videoPlayer.pause();
    videoPlayer.removeAttribute("src");
    videoPlayer.load();
    activeVideoId = null;
    activeVideoName.textContent = "영상 선택 대기 중";
    playerPlaceholder.classList.remove("hidden");
    subtitleSelect.replaceChildren(new Option("자막 없음", ""));
    subtitleSelect.disabled = true;
    subtitleInput.disabled = true;
    downloadSubtitleButton.hidden = true;
    downloadSubtitleButton.disabled = true;
    jobChargePanel.hidden = true;
    confirmJobChargeButton.disabled = true;
    subtitleStatus.textContent = "영상 자막 변환은 Android APK에서만 가능합니다.";
    playerMessage.textContent = "";
    if (videos.length) selectVideo(videos[Math.min(index, videos.length - 1)].id);
  }
  renderVideos();
}

function attachSelectedSubtitle() {
  videoPlayer.querySelectorAll("track[data-managed='true']").forEach((track) => track.remove());
  if (activeTrackUrl) {
    URL.revokeObjectURL(activeTrackUrl);
    activeTrackUrl = null;
  }

  const entry = videos.find((video) => video.id === activeVideoId);
  const selected = Number.parseInt(subtitleSelect.value, 10);
  if (!entry || !Number.isInteger(selected) || !entry.subtitles[selected]) {
    updateSubtitleDownloadButton(null);
    return;
  }

  const subtitle = entry.subtitles[selected];
  updateSubtitleDownloadButton(entry);
  activeTrackUrl = URL.createObjectURL(subtitle.blob);
  const track = document.createElement("track");
  track.dataset.managed = "true";
  track.kind = "subtitles";
  track.label = subtitle.name;
  track.srclang = subtitle.language;
  track.src = activeTrackUrl;
  track.default = true;
  track.addEventListener("load", () => {
    track.track.mode = "showing";
  }, { once: true });
  videoPlayer.append(track);
}

function srtToVtt(contents) {
  const normalized = contents.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  return `WEBVTT\n\n${normalized
    .replace(/^\s*\d+\s*$/gm, "")
    .replace(/(\d{2}:\d{2}:\d{2})[,.](\d{3})/g, "$1.$2")
    .trim()}`;
}

function offsetSrtTimestamp(timestamp, offsetMilliseconds) {
  const match = /^(\d+):(\d{2}):(\d{2})[,.](\d{3})$/.exec(timestamp);
  if (!match) throw new Error("음성 구간에서 올바른 SRT 타임코드를 받지 못했습니다.");

  const milliseconds = (((Number(match[1]) * 60 + Number(match[2])) * 60 + Number(match[3])) * 1000)
    + Number(match[4])
    + offsetMilliseconds;
  const hours = Math.floor(milliseconds / 3_600_000);
  const minutes = Math.floor((milliseconds % 3_600_000) / 60_000);
  const seconds = Math.floor((milliseconds % 60_000) / 1000);
  const remainder = milliseconds % 1000;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")},${String(remainder).padStart(3, "0")}`;
}

function mergeSrtSegments(segments) {
  let cueNumber = 1;
  return segments.map((segment) => {
    const offsetMilliseconds = Math.round(segment.startTime * 1000);
    return segment.srtText.split(/\n\s*\n/).filter(Boolean).map((block) => {
      const lines = block.split("\n");
      const timestamps = lines[1] && lines[1].match(/^(.+?)\s+-->\s+(.+)$/);
      if (!timestamps) throw new Error("음성 구간의 SRT 타임코드를 합치지 못했습니다.");
      lines[0] = String(cueNumber);
      cueNumber += 1;
      lines[1] = `${offsetSrtTimestamp(timestamps[1], offsetMilliseconds)} --> ${offsetSrtTimestamp(timestamps[2], offsetMilliseconds)}`;
      return lines.join("\n");
    }).join("\n\n");
  }).filter(Boolean).join("\n\n");
}

function getSrtCueSignatures(srtText) {
  const cleaned = srtText
    .replace(/^\uFEFF/, "")
    .replace(/^```(?:srt)?\s*/i, "")
    .replace(/\s*```$/, "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .trim();
  const blocks = cleaned.split(/\n\s*\n/).filter(Boolean);
  return blocks.map((block) => {
    const lines = block.split("\n");
    const cueNumber = lines[0].trim();
    const timestamp = lines[1] && lines[1].trim();
    if (!/^\d+$/.test(cueNumber)
        || !/^\d{2,}:\d{2}:\d{2}[,.]\d{3}\s+-->\s+\d{2,}:\d{2}:\d{2}[,.]\d{3}$/.test(timestamp || "")
        || !lines.slice(2).join("\n").trim()) {
      throw new Error("SRT 형식이 올바르지 않습니다.");
    }
    return `${cueNumber}\n${timestamp}`;
  });
}

async function waitForVideoMetadata() {
  if (videoPlayer.error) throw new Error("영상 정보를 읽지 못했습니다.");
  if (videoPlayer.readyState >= 1) return;
  await new Promise((resolve, reject) => {
    const cleanup = () => {
      videoPlayer.removeEventListener("loadedmetadata", onLoaded);
      videoPlayer.removeEventListener("error", onError);
    };
    const onLoaded = () => {
      cleanup();
      resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error("영상 정보를 읽지 못했습니다."));
    };
    videoPlayer.addEventListener("loadedmetadata", onLoaded, { once: true });
    videoPlayer.addEventListener("error", onError, { once: true });
  });
}

function getPendingTranscription(entry, targetLanguageCode) {
  const pending = entry.pendingTranscription || {
    languageCode: transcriptionLanguage.value === "auto" ? null : transcriptionLanguage.value,
    requestedSourceLanguage: transcriptionLanguage.value,
    targetLanguageCode,
    jobId: crypto.randomUUID(),
    jobStarted: false,
    jobCompleted: false,
    speechProvider: providerRouting.speech,
    translationProvider: providerRouting.translation,
    audioSegments: [],
    transcriptions: [],
    segments: [],
    audioReady: false,
    complete: false,
    srtText: ""
  };
  if (pending.targetLanguageCode !== targetLanguageCode) {
    pending.targetLanguageCode = targetLanguageCode;
    pending.segments = [];
    pending.complete = false;
    pending.srtText = "";
    pending.chargeQuote = null;
    pending.chargeStatus = "unconfirmed";
    pending.jobCompleted = false;
    if (pending.chargeStatus === "charged") {
      pending.transcriptions = [];
      pending.jobId = crypto.randomUUID();
      pending.jobStarted = false;
    }
  }
  pending.audioSegments ||= [];
  pending.transcriptions ||= [];
  pending.segments ||= [];
  if (pending.speechProvider && pending.speechProvider !== providerRouting.speech) {
    pending.jobId = crypto.randomUUID();
    pending.jobStarted = false;
    pending.jobCompleted = false;
    pending.transcriptions = [];
    pending.segments = [];
    pending.languageCode = transcriptionLanguage.value === "auto" ? null : transcriptionLanguage.value;
    pending.complete = false;
    pending.srtText = "";
    pending.chargeQuote = null;
    pending.chargeStatus = "unconfirmed";
    pending.jobCompleted = false;
  }
  if (pending.translationProvider && pending.translationProvider !== providerRouting.translation) {
    pending.segments = [];
    pending.complete = false;
    pending.srtText = "";
    pending.chargeQuote = null;
    const charged = pending.chargeStatus === "charged";
    pending.chargeStatus = "unconfirmed";
    pending.jobCompleted = false;
    if (charged) {
      pending.transcriptions = [];
      pending.jobId = crypto.randomUUID();
      pending.jobStarted = false;
    }
  }
  pending.speechProvider = providerRouting.speech;
  pending.translationProvider = providerRouting.translation;
  entry.pendingTranscription = pending;
  return pending;
}

async function transcribeAudioSegments(entry, targetLanguageCode, pending) {
  if (!pending.audioSegments.length) {
    throw new Error("영상에서 처리할 오디오를 추출하지 못했습니다.");
  }
  if (pending.complete) return pending;

  if (!pending.jobStarted) {
    const job = await firebaseClient.call("startSubtitleJob", {
      jobId: pending.jobId,
      speechProvider: pending.speechProvider,
      translationProvider: pending.translationProvider,
      sourceLanguage: pending.requestedSourceLanguage,
      targetLanguage: targetLanguageCode,
      expectedSegmentCount: pending.audioSegments.length
    });
    updateCreditBalance(job.balance);
    pending.jobStarted = true;
  }

  reportConversionProgress(
    entry,
    `오디오 준비 완료 · ${pending.audioSegments.length}개 구간 ${providerLabels[pending.speechProvider]} → ${providerLabels[pending.translationProvider]} 처리 중`,
    null
  );
  for (let index = 0; index < pending.audioSegments.length; index += 1) {
    if (pending.segments[index]) continue;
    const audioSegment = pending.audioSegments[index];
    let transcription = pending.transcriptions[index];
    if (!transcription) {
      transcription = await transcribeAudio(audioSegment.audioBlob, {
        provider: pending.speechProvider,
        jobId: pending.jobId,
        segmentIndex: index,
        languageCode: pending.languageCode || pending.requestedSourceLanguage,
        callFunction: (name, data, options) => firebaseClient.call(name, data, options),
        onProgress: (message, etaSeconds) => reportConversionProgress(entry, message, etaSeconds),
        onLanguageDetected: (languageCode) => {
          pending.languageCode = languageCode;
          showDetectedLanguage(languageCode);
        },
      });
      pending.languageCode = transcription.languageCode;
      pending.transcriptions[index] = transcription;
    }

    let translatedSrt = transcription.srtText;
    if (transcription.languageCode !== targetLanguageCode) {
      if (!hasSelectedCredential(pending.translationProvider)) {
        throw new Error(`${providerLabels[pending.translationProvider]} 번역 키를 등록·선택한 뒤 다시 시도해 주세요. 음성 인식 결과는 보관됩니다.`);
      }
    }
    const translation = await firebaseClient.call("translateSubtitleSrt", {
      jobId: pending.jobId,
      segmentIndex: index,
      provider: pending.translationProvider
    }, { timeout: 300000 });
    getSrtCueSignatures(translation.srtText);
    translatedSrt = translation.srtText;

    pending.segments[index] = {
      startTime: audioSegment.startTime,
      endTime: audioSegment.endTime,
      srtText: translatedSrt
    };
    pending.srtText = mergeSrtSegments(pending.segments.filter(Boolean));
    reportConversionProgress(
      entry,
      `${providerLabels[pending.speechProvider]} 음성 및 ${providerLabels[pending.translationProvider]} 번역 ${pending.segments.filter(Boolean).length}/${pending.audioSegments.length}개 구간 완료`,
      null
    );
  }
  if (!pending.jobCompleted) {
    const completedJob = await firebaseClient.call("completeSubtitleJob", { jobId: pending.jobId });
    pending.processedAudioSeconds = completedJob.processedAudioSeconds;
    pending.jobCompleted = true;
  }
  pending.complete = true;
  return pending;
}

async function transcribeOfflineVideo(entry, targetLanguageCode) {
  const pending = getPendingTranscription(entry, targetLanguageCode);
  if (!pending.audioReady) {
    pending.audioSegments = await extractMp3Segments(entry.file, {
      segmentSeconds: SUBTITLE_AUDIO_SEGMENT_SECONDS,
      onProgress: (message, etaSeconds) => reportConversionProgress(entry, message, etaSeconds)
    });
    pending.audioReady = true;
  }
  return transcribeAudioSegments(entry, targetLanguageCode, pending);
}

async function transcribeCapturedVideo(entry, targetLanguageCode) {
  await waitForVideoMetadata();
  const pending = getPendingTranscription(entry, targetLanguageCode);
  if (!pending.audioReady) {
    const lastAudioSegment = pending.audioSegments[pending.audioSegments.length - 1];
    const capture = createVideoAudioCapture(videoPlayer, {
      startAtSeconds: lastAudioSegment ? lastAudioSegment.endTime : 0,
      segmentSeconds: SUBTITLE_AUDIO_SEGMENT_SECONDS,
      pauseBetweenSegments: false,
      onProgress: (message, etaSeconds) => reportConversionProgress(entry, message, etaSeconds)
    });

    try {
      while (!pending.audioReady) {
        const segment = await capture.nextSegment();
        if (!segment) {
          pending.audioReady = true;
          break;
        }
        pending.audioSegments.push({
          startTime: segment.startTime,
          endTime: segment.endTime,
          audioBlob: segment.audioBlob
        });
        reportConversionProgress(
          entry,
          `오디오 ${pending.audioSegments.length}개 구간 준비 완료 · ${formatDuration(segment.endTime)}까지`,
          null
        );
      }
    } finally {
      await capture.dispose();
    }
  }
  return transcribeAudioSegments(entry, targetLanguageCode, pending);
}

function parseSubtitle(file, contents) {
  if (file.name.toLowerCase().endsWith(".vtt")) {
    return contents.startsWith("WEBVTT") ? contents : `WEBVTT\n\n${contents}`;
  }
  return srtToVtt(contents);
}

function reportConversionProgress(entry, message, etaSeconds) {
  entry.progressMessage = message;
  if (etaSeconds !== undefined) {
    entry.etaSeconds = Number.isFinite(etaSeconds) ? etaSeconds : null;
    entry.etaUpdatedAt = entry.etaSeconds === null ? null : Date.now();
  }
  if (entry.id === activeVideoId) {
    updateConversionStatus(entry);
    playerMessage.textContent = "";
  }
  renderVideos();
}

async function runSubtitleGeneration(id) {
  if (!WEB_SUBTITLE_CONVERSION_ENABLED) {
    playerMessage.textContent = getUiLanguage() === "en"
      ? "Video subtitle conversion is available only in the Android APK."
      : "영상 자막 변환은 Android APK에서만 사용할 수 있습니다.";
    return;
  }
  const entry = videos.find((video) => video.id === id);
  if (!entry || conversionInProgress) return;
  if (entry.id !== activeVideoId) selectVideo(entry.id);

  const targetLanguageCode = subtitleTargetLanguage.value;
  if (!currentUser || !firebaseClient) {
    subtitleStatus.textContent = "변환 전에 Google 로그인이 필요합니다.";
    playerMessage.textContent = "Google 로그인 후 공급자별 AI 키를 등록해 주세요.";
    openAiSettings("영상 변환을 시작하려면 먼저 Google 계정으로 로그인해 주세요.");
    return;
  }
  const speechProvider = providerRouting.speech;
  const translationProvider = providerRouting.translation;
  if (!hasSelectedCredential(speechProvider)) {
    const message = `${providerLabels[speechProvider]} 음성 키를 계정에 등록하고 선택해 주세요.`;
    subtitleStatus.textContent = "음성 공급자 키가 필요합니다.";
    playerMessage.textContent = message;
    openAiSettings(message);
    return;
  }
  if (!targetLanguageCode) {
    subtitleStatus.textContent = "변환 언어를 선택해 주세요.";
    subtitleTargetLanguage.focus();
    return;
  }
  if (transcriptionLanguage.value !== "auto"
      && transcriptionLanguage.value !== targetLanguageCode
      && !hasSelectedCredential(translationProvider)) {
    const message = `${providerLabels[translationProvider]} 번역 키를 계정에 등록하고 선택해 주세요.`;
    subtitleStatus.textContent = "텍스트 번역 공급자 키가 필요합니다.";
    playerMessage.textContent = message;
    openAiSettings(message);
    return;
  }
  if (transcriptionLanguage.value === "auto" && !entry.pendingTranscription) {
    detectedLanguageStatus.textContent = `${providerLabels[speechProvider]}가 이번 영상의 원본 언어를 자동 감지하는 중입니다.`;
  }

  conversionInProgress = true;
  entry.processing = true;
  setSubtitleConversionControlsDisabled(true);
  entry.progressMessage = "자막 생성 준비 중...";
  entry.startedAt = Date.now();
  entry.etaSeconds = null;
  entry.etaUpdatedAt = null;
  playerMessage.textContent = "";
  window.clearInterval(conversionTimer);
  conversionTimer = window.setInterval(() => updateConversionStatus(entry), 1000);
  renderVideos();

  try {
    const transcription = entry.file.size >= FFMPEG_MAX_INPUT_BYTES
      ? await transcribeCapturedVideo(entry, targetLanguageCode)
      : await transcribeOfflineVideo(entry, targetLanguageCode);
    const srtText = transcription.srtText;
    const pending = entry.pendingTranscription;
    const quote = await firebaseClient.call("createJobChargeQuote", { jobId: pending.jobId });
    pending.chargeQuote = quote;
    pending.chargeStatus = "unconfirmed";

    const baseName = entry.file.name.replace(/\.[^.]+$/, "");
    const subtitle = {
      blob: new Blob([srtToVtt(srtText)], { type: "text/vtt;charset=utf-8" }),
      srtBlob: new Blob([srtText], { type: "application/x-subrip;charset=utf-8" }),
      language: targetLanguageCode,
      name: `${baseName}.${targetLanguageCode}.srt`,
      requiresCharge: true,
      chargeStatus: "unconfirmed",
      jobId: pending.jobId,
      quoteId: quote.quoteId
    };
    entry.subtitles.push(subtitle);
    updateSubtitleMenu(entry);
    subtitleSelect.value = String(entry.subtitles.length - 1);
    attachSelectedSubtitle();
    entry.progressMessage = "번역 완료 · 코인 확인 필요";
    if (entry.id === activeVideoId) {
      subtitleStatus.textContent = `${getLanguageLabel(targetLanguageCode)} 자막 생성 완료 · 실제 처리 시간으로 계산한 코인 차감액을 확인해 주세요.`;
      playerMessage.textContent = "코인 차감 확정 후 SRT를 다운로드할 수 있습니다.";
    }
    updateJobChargePanel(entry);
  } catch (error) {
    entry.progressMessage = `실패: ${error.message}`;
    if (transcriptionLanguage.value === "auto") {
      detectedLanguageStatus.textContent = `${providerLabels[speechProvider]} 자동 감지 또는 자막 생성에 실패했습니다. 아래 오류를 확인해 주세요.`;
    }
    if (entry.id === activeVideoId) {
      const pending = entry.pendingTranscription;
      const hasSavedProgress = pending
        && (pending.audioSegments?.length || pending.transcriptions?.length || pending.segments?.length);
      subtitleStatus.textContent = hasSavedProgress
        ? "자막 생성이 중단됐습니다. 다시 누르면 완료된 단계부터 이어집니다."
        : "자막 생성에 실패했습니다.";
      playerMessage.textContent = hasSavedProgress
        ? `${error.message} 준비된 오디오 구간과 완료된 자막은 이 페이지를 유지하는 동안 보관됩니다.`
        : error.message;
    }
  } finally {
    window.clearInterval(conversionTimer);
    conversionTimer = null;
    entry.processing = false;
    conversionInProgress = false;
    setSubtitleConversionControlsDisabled(false);
    renderVideos();
  }
}

videoInput.addEventListener("change", (event) => {
  if (!WEB_SUBTITLE_CONVERSION_ENABLED) {
    event.target.value = "";
    return;
  }
  const files = Array.from(event.target.files || []);
  files.forEach((file) => {
    if (!isVideoFile(file)) return;
    const entry = createVideoEntry(file);
    videos.push(entry);
    if (!activeVideoId) selectVideo(entry.id);
  });
  renderVideos();
  videoInput.value = "";
});

subtitleInput.addEventListener("change", async (event) => {
  const file = event.target.files && event.target.files[0];
  const entry = videos.find((video) => video.id === activeVideoId);
  if (!file || !entry) return;

  try {
    const raw = await file.text();
    const vtt = parseSubtitle(file, raw);
    const blob = new Blob([vtt], { type: "text/vtt;charset=utf-8" });
    const language = window.prompt("자막 언어 코드를 입력하세요 (예: ko, en, ja)", "ko");
    entry.subtitles.push({
      blob,
      language: /^[a-z]{2,3}(-[A-Z]{2})?$/.test(language || "") ? language : "und",
      name: file.name
    });
    updateSubtitleMenu(entry);
    subtitleSelect.value = String(entry.subtitles.length - 1);
    attachSelectedSubtitle();
    subtitleStatus.textContent = `${file.name} 자막을 추가했어요.`;
    renderVideos();
  } catch (error) {
    playerMessage.textContent = `자막 파일을 읽지 못했습니다: ${error.message}`;
  }
  subtitleInput.value = "";
});

subtitleSelect.addEventListener("change", attachSelectedSubtitle);
confirmJobChargeButton.addEventListener("click", async () => {
  const entry = videos.find((video) => video.id === activeVideoId);
  const pending = entry && entry.pendingTranscription;
  const quote = pending && pending.chargeQuote;
  if (!currentUser || !firebaseClient || !entry || !pending || !quote || pending.chargeStatus === "charged") return;

  confirmJobChargeButton.disabled = true;
  jobChargeStatus.textContent = "서버에서 quote, 잔액 및 중복 차감을 확인하고 있습니다.";
  try {
    const result = await firebaseClient.call("confirmJobCharge", {
      jobId: pending.jobId,
      quoteId: quote.quoteId
    });
    pending.chargeStatus = "charged";
    pending.chargeResult = result;
    entry.subtitles.forEach((subtitle) => {
      if (subtitle.jobId === pending.jobId) subtitle.chargeStatus = "charged";
    });
    updateCreditBalance(result.balance);
    await loadCreditHistory();
    updateJobChargePanel(entry);
    updateSubtitleDownloadButton(entry);
    subtitleStatus.textContent = `${formatUsageCount(result.coinAmount)} 코인 차감이 확정됐어요. 이제 SRT를 다운로드할 수 있습니다.`;
    playerMessage.textContent = "SRT 다운로드를 눌러 원하는 위치에 저장하세요.";
  } catch (error) {
    const errorCode = String(error.code || "").split("/").pop();
    if (errorCode === "deadline-exceeded") {
      try {
        const renewedQuote = await firebaseClient.call("createJobChargeQuote", { jobId: pending.jobId });
        pending.chargeQuote = renewedQuote;
        entry.subtitles.forEach((subtitle) => {
          if (subtitle.jobId === pending.jobId) subtitle.quoteId = renewedQuote.quoteId;
        });
        jobChargeStatus.textContent = "기존 quote가 만료되어 최신 처리량으로 다시 계산했습니다. 확인 후 다시 확정해 주세요.";
      } catch (quoteError) {
        jobChargeStatus.textContent = `새 코인 quote를 만들지 못했습니다: ${quoteError.message}`;
      }
    } else {
      jobChargeStatus.textContent = `코인 차감이 확정되지 않았습니다: ${error.message}`;
    }
  } finally {
    updateJobChargePanel(entry);
    updateSubtitleDownloadButton(entry);
  }
});

downloadSubtitleButton.addEventListener("click", () => {
  const entry = videos.find((video) => video.id === activeVideoId);
  const selectedIndex = Number.parseInt(subtitleSelect.value, 10);
  const subtitle = entry && Number.isInteger(selectedIndex) ? entry.subtitles[selectedIndex] : null;
  if (subtitle && subtitle.srtBlob && (!subtitle.requiresCharge || subtitle.chargeStatus === "charged")) {
    downloadSrt(subtitle.name, subtitle.srtBlob);
  }
});
videoPlayer.addEventListener("error", () => {
  if (!videoPlayer.src) return;
  playerMessage.textContent = "이 브라우저에서 재생할 수 없는 코덱일 수 있어요. MP4(H.264)로 변환해 다시 시도해 주세요. 웹페이지가 기기에 코덱을 설치할 수는 없습니다.";
});
videoPlayer.addEventListener("loadeddata", () => {
  playerMessage.textContent = "";
});

const uploadZone = document.querySelector(".upload-zone");
["dragenter", "dragover"].forEach((eventName) => {
  uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadZone.classList.add("dragging");
  });
});
["dragleave", "drop"].forEach((eventName) => {
  uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadZone.classList.remove("dragging");
  });
});
uploadZone.addEventListener("drop", (event) => {
  if (!WEB_SUBTITLE_CONVERSION_ENABLED) return;
  const files = Array.from(event.dataTransfer.files || []);
  files.filter((file) => file.type.startsWith("video/") || /\.(avi|mkv)$/i.test(file.name))
    .forEach((file) => videos.push(createVideoEntry(file)));
  if (!activeVideoId && videos.length) selectVideo(videos[0].id);
  renderVideos();
});
updateMainNavigation();
updateTranscriptionLanguageStatus();
renderVideos();
// Render the initial page state after all UI handlers are attached.


